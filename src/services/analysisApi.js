import { getHedgedVerdict } from '../utils/riskUtils';

const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 'http://localhost:5000/api';

const titleFor = (type, payload) => {
  if (type === 'message') {
    return payload.claimedPerson ? `Message claiming ${payload.claimedPerson}` : 'Financial Message Analysis';
  }
  if (type === 'media') {
    return payload.mediaFile?.name || 'Media Deepfake Analysis';
  }
  return payload.platformUrl || 'Platform Domain Analysis';
};

export async function analyzeWithApi(payload) {
  const { type } = payload;
  let response;

  if (type === 'media') {
    const form = new FormData();
    form.append('file', payload.mediaFile);
    response = await fetch(`${baseUrl}/analyze/media`, {
      method: 'POST',
      body: form
    });
  } else {
    const body = type === 'message'
      ? { message: payload.messageText }
      : { url: payload.platformUrl, claimedCompany: payload.claimedPerson };

    response = await fetch(`${baseUrl}/analyze/${type}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
  }

  if (!response.ok) {
    throw new Error(`API analysis failed with status: ${response.status}`);
  }

  const json = await response.json();
  const data = json.data || json;
  const threatLevel = data.riskLevel || (data.scores?.overall >= 70 ? 'CRITICAL' : data.scores?.overall >= 40 ? 'MEDIUM' : 'LOW');

  return {
    id: data.id || `SCAN-${Date.now()}`,
    type: type || 'message',
    title: titleFor(type, payload),
    inputData: payload,
    scores: {
      overall: data.scores?.overall ?? 75,
      communication: data.scores?.communication ?? 60,
      deepfake: data.scores?.deepfake ?? 0,
      platform: data.scores?.platform ?? 20,
      confidence: data.confidence ?? 96.5
    },
    threatLevel,
    summary: typeof data.recommendation === 'string' ? data.recommendation : getHedgedVerdict(data.scores?.overall ?? 75),
    findings: (data.findings || []).map((finding, index) => ({
      id: finding.id || `find-${index}`,
      category: finding.category || 'General Compliance',
      severity: finding.severity || 'HIGH',
      title: finding.title || 'Regulatory Risk Signal',
      description: finding.description || finding.whyFlagged || 'Flagged under SEBI investor caution guidelines.',
      scoreContribution: finding.scoreContribution || 25,
      sebiGuideline: finding.sebiGuidelines?.[0]?.title || finding.sebiGuideline || 'SEBI (Investment Advisers) Regulations, 2013'
    })),
    recommendations: [
      typeof data.recommendation === 'string' ? data.recommendation : 'Do not transfer funds via private UPI or unverified escrow accounts.',
      'Verify the intermediary on the SEBI Directory (sebi.gov.in/intermediaries.html).',
      'Report suspicious solicitation to SEBI SCORES (scores.gov.in) and CyberCrime (cybercrime.gov.in).'
    ]
  };
}
