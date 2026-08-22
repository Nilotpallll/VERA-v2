import { getHedgedVerdict } from '../utils/riskUtils';

const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '');
const titleFor = (type, payload) => type === 'message' ? (payload.sender ? `Message from ${payload.sender}` : 'Message analysis') : type === 'media' ? (payload.mediaFile?.name || 'Media analysis') : payload.platformUrl;

export async function analyzeWithApi(payload) {
  if (!baseUrl) throw new Error('No API URL configured');
  const { type } = payload; let response;
  if (type === 'media') { const form = new FormData(); form.append('file', payload.mediaFile); response = await fetch(`${baseUrl}/api/analyze/media`, { method: 'POST', body: form }); }
  else { const body = type === 'message' ? { message: payload.messageText } : { url: payload.platformUrl, claimedCompany: payload.platformName }; response = await fetch(`${baseUrl}/api/analyze/${type}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
  if (!response.ok) throw new Error('Analysis request failed');
  const { data } = await response.json(); const threatLevel = data.riskLevel;
  return { id: data.id, type, title: titleFor(type, payload), inputData: payload, scores: { ...data.scores, confidence: 95 }, threatLevel, summary: getHedgedVerdict(data.scores.overall), findings: data.findings.map((finding, index) => ({ ...finding, id: `${data.id}-${index}`, evidence: finding.scoreContribution ? `Risk contribution: ${finding.scoreContribution}` : 'Rule-based signal detected.', tags: [] })), recommendations: [{ action: threatLevel === 'LOW' ? 'Continue with care' : 'Pause and verify', priority: threatLevel === 'LOW' ? 'RECOMMENDED' : 'URGENT', detail: data.recommendation }] };
}
