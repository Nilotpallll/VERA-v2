'use strict';

const path = require('path');

const VALID_PROVIDERS = new Set(['legacy_simulation', 'efficientnet']);

function parseBoolean(value, fallback) {
  if (value === undefined) return fallback;
  return String(value).toLowerCase() === 'true';
}

function normaliseProvider(value) {
  if (!value) return 'legacy_simulation';
  return String(value).trim().toLowerCase();
}

function loadModelConfig() {
  const provider = normaliseProvider(process.env.MEDIA_MODEL_PROVIDER);

  if (!VALID_PROVIDERS.has(provider)) {
    throw new Error(
      `Invalid MEDIA_MODEL_PROVIDER "${provider}". Valid values: ${Array.from(VALID_PROVIDERS).join(', ')}`
    );
  }

  const modelMetadataPath = process.env.EFFICIENTNET_MODEL_METADATA_PATH
    ? path.resolve(process.cwd(), process.env.EFFICIENTNET_MODEL_METADATA_PATH)
    : null;

  return {
    provider,
    fallbackEnabled: parseBoolean(process.env.MEDIA_MODEL_FALLBACK_ENABLED, true),
    metadataPath: modelMetadataPath,
    defaultThreshold: Number(process.env.EFFICIENTNET_DEFAULT_THRESHOLD || '0.5'),
  };
}

module.exports = { loadModelConfig, VALID_PROVIDERS };
