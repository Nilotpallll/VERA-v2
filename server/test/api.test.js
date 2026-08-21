'use strict';
/**
 * test/api.test.js
 *
 * Minimal smoke-test script — no test framework required.
 * Run:  node test/api.test.js
 *
 * Prerequisites:
 *  1. Server running  (npm run dev  OR  npm start)
 *  2. DB initialised  (npm run db:init)
 *  3. .env present with valid DATABASE_URL
 */

const http = require('http');
const path = require('path');
const fs   = require('fs');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:5000';

let passed = 0;
let failed = 0;
let lastAnalysisId = null;

// ── Helpers ───────────────────────────────────────────────────────────────────

function request(method, urlPath, body, contentType = 'application/json') {
  return new Promise((resolve, reject) => {
    const url      = new URL(BASE_URL + urlPath);
    const bodyStr  = body ? JSON.stringify(body) : null;
    const headers  = {};

    if (bodyStr) {
      headers['Content-Type']   = contentType;
      headers['Content-Length'] = Buffer.byteLength(bodyStr);
    }

    const req = http.request(
      { hostname: url.hostname, port: url.port || 80, path: url.pathname + url.search, method, headers },
      (res) => {
        let data = '';
        res.on('data', (c) => { data += c; });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, body: data });
          }
        });
      }
    );

    req.on('error', reject);
    if (bodyStr) req.write(bodyStr);
    req.end();
  });
}

function multipartRequest(urlPath, filePath, fieldName = 'file') {
  return new Promise((resolve, reject) => {
    const boundary  = `----VERABoundary${Date.now()}`;
    const filename  = path.basename(filePath);
    const fileData  = fs.readFileSync(filePath);
    const mime      = filename.endsWith('.mp4') ? 'video/mp4' : 'audio/mpeg';

    const pre  = Buffer.from(
      `--${boundary}\r\nContent-Disposition: form-data; name="${fieldName}"; filename="${filename}"\r\nContent-Type: ${mime}\r\n\r\n`
    );
    const post = Buffer.from(`\r\n--${boundary}--\r\n`);
    const body = Buffer.concat([pre, fileData, post]);

    const url = new URL(BASE_URL + urlPath);

    const req = http.request(
      {
        hostname: url.hostname,
        port:     url.port || 80,
        path:     url.pathname,
        method:   'POST',
        headers:  {
          'Content-Type':   `multipart/form-data; boundary=${boundary}`,
          'Content-Length': body.length,
        },
      },
      (res) => {
        let data = '';
        res.on('data', (c) => { data += c; });
        res.on('end', () => {
          try { resolve({ status: res.statusCode, body: JSON.parse(data) }); }
          catch { resolve({ status: res.statusCode, body: data }); }
        });
      }
    );

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function assert(label, condition, detail = '') {
  if (condition) {
    console.log(`  ✅  ${label}`);
    passed++;
  } else {
    console.error(`  ❌  ${label}${detail ? ' — ' + detail : ''}`);
    failed++;
  }
}

async function run(label, fn) {
  console.log(`\n▶  ${label}`);
  try {
    await fn();
  } catch (err) {
    console.error(`  💥  Unexpected error: ${err.message}`);
    failed++;
  }
}

// ── Tests ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('═══════════════════════════════════════');
  console.log('  VERA API — Smoke Tests');
  console.log(`  Target: ${BASE_URL}`);
  console.log('═══════════════════════════════════════');

  // 1. Health
  await run('GET /api/health', async () => {
    const { status, body } = await request('GET', '/api/health');
    assert('HTTP 200', status === 200, `got ${status}`);
    assert('status: ok', body.status === 'ok', JSON.stringify(body));
    assert('service name present', body.service === 'VERA API');
    assert('database: connected', body.database === 'connected');
  });

  // 2. Message — high-risk input
  await run('POST /api/analyze/message (high-risk)', async () => {
    const { status, body } = await request('POST', '/api/analyze/message', {
      message:
        'I am a registered investment advisor. Invest today and receive guaranteed 40% returns. ' +
        'Only 5 slots remaining. Send amount through UPI.',
    });
    assert('HTTP 201',              status === 201, `got ${status}`);
    assert('success: true',         body.success === true);
    assert('data.id present',       !!body.data?.id);
    assert('type = MESSAGE',        body.data?.type === 'MESSAGE');
    assert('scores object present', !!body.data?.scores);
    assert('riskLevel present',     ['LOW','MEDIUM','HIGH','CRITICAL'].includes(body.data?.riskLevel));
    assert('communication score > 50', body.data?.scores?.communication > 50,
      `got ${body.data?.scores?.communication}`);
    assert('findings array',        Array.isArray(body.data?.findings));
    assert('at least 1 finding',    body.data?.findings?.length >= 1);
    assert('recommendation string', typeof body.data?.recommendation === 'string');
    lastAnalysisId = body.data?.id;
  });

  // 3. Message — low-risk input
  await run('POST /api/analyze/message (low-risk)', async () => {
    const { status, body } = await request('POST', '/api/analyze/message', {
      message: 'Please contact our customer support team if you have any questions.',
    });
    assert('HTTP 201',          status === 201);
    assert('communication score < 40', body.data?.scores?.communication < 40,
      `got ${body.data?.scores?.communication}`);
  });

  // 4. Message — validation error
  await run('POST /api/analyze/message (empty — expect 400)', async () => {
    const { status, body } = await request('POST', '/api/analyze/message', { message: '' });
    assert('HTTP 400',         status === 400, `got ${status}`);
    assert('success: false',   body.success === false);
    assert('error.message set', !!body.error?.message);
  });

  // 5. Platform analysis
  await run('POST /api/analyze/platform (suspicious URL)', async () => {
    const { status, body } = await request('POST', '/api/analyze/platform', {
      url:            'https://sebi-profit-invest-official.xyz/register',
      claimedCompany: 'SEBI Official',
    });
    assert('HTTP 201',             status === 201, `got ${status}`);
    assert('type = PLATFORM',      body.data?.type === 'PLATFORM');
    assert('platform score > 40',  body.data?.scores?.platform > 40,
      `got ${body.data?.scores?.platform}`);
    assert('findings present',     body.data?.findings?.length >= 1);
  });

  // 6. Platform — missing URL
  await run('POST /api/analyze/platform (no URL — expect 400)', async () => {
    const { status, body } = await request('POST', '/api/analyze/platform', {});
    assert('HTTP 400',  status === 400, `got ${status}`);
    assert('success: false', body.success === false);
  });

  // 7. Media — simulate with a tiny synthetic binary file
  await run('POST /api/analyze/media (synthetic mp4)', async () => {
    // Write a tiny dummy file so we can test multipart upload
    const tmpPath = path.join(__dirname, '_test_dummy.mp4');
    fs.writeFileSync(tmpPath, Buffer.alloc(1024, 0xAB)); // 1 KB dummy

    try {
      const { status, body } = await multipartRequest('/api/analyze/media', tmpPath);
      assert('HTTP 201',           status === 201, `got ${status}`);
      assert('type = MEDIA',       body.data?.type === 'MEDIA');
      assert('deepfake score set', typeof body.data?.scores?.deepfake === 'number',
        `got ${body.data?.scores?.deepfake}`);
      assert('provider: MVP_SIMULATION', body.data?.analysisProvider?.includes('MVP_SIMULATION'));
    } finally {
      fs.unlinkSync(tmpPath);
    }
  });

  // 8. Demo endpoint
  await run('POST /api/demo/analyze', async () => {
    const { status, body } = await request('POST', '/api/demo/analyze');
    assert('HTTP 201',             status === 201, `got ${status}`);
    assert('success: true',        body.success === true);
    assert('_demo flag',           body._demo === true);
    assert('CRITICAL or HIGH risk',
      ['HIGH','CRITICAL'].includes(body.data?.riskLevel),
      `got ${body.data?.riskLevel}`);
    assert('overall score > 60',   body.data?.scores?.overall > 60,
      `got ${body.data?.scores?.overall}`);
    assert('≥5 findings',          body.data?.findings?.length >= 5,
      `got ${body.data?.findings?.length}`);
  });

  // 9. History list
  await run('GET /api/analyses', async () => {
    const { status, body } = await request('GET', '/api/analyses');
    assert('HTTP 200',        status === 200, `got ${status}`);
    assert('success: true',   body.success === true);
    assert('data array',      Array.isArray(body.data));
    assert('meta present',    !!body.meta);
  });

  // 10. Filter by type
  await run('GET /api/analyses?type=MESSAGE', async () => {
    const { status, body } = await request('GET', '/api/analyses?type=MESSAGE');
    assert('HTTP 200',   status === 200);
    assert('data array', Array.isArray(body.data));
  });

  // 11. Single analysis by ID
  await run('GET /api/analyses/:id (last message analysis)', async () => {
    if (!lastAnalysisId) {
      console.log('  ⏭  Skipped — no analysisId from previous test.');
      return;
    }
    const { status, body } = await request('GET', `/api/analyses/${lastAnalysisId}`);
    assert('HTTP 200',            status === 200, `got ${status}`);
    assert('correct ID returned', body.data?.id === lastAnalysisId);
    assert('findings present',    Array.isArray(body.data?.findings));
  });

  // 12. 404 for unknown analysis ID
  await run('GET /api/analyses/non-existent-id (expect 404 or 500)', async () => {
    const { status } = await request('GET', '/api/analyses/00000000-0000-0000-0000-000000000000');
    assert('404 returned', status === 404, `got ${status}`);
  });

  // ── Summary ──────────────────────────────────────────────────────────────────
  console.log('\n═══════════════════════════════════════');
  console.log(`  Results:  ✅  ${passed} passed   ❌  ${failed} failed`);
  console.log('═══════════════════════════════════════\n');
  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
