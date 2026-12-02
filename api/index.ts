import app, {
  getAiClient,
  extractJson,
  summarizeGeminiErrorPt,
  classifyGeminiError,
  ensureWavBase64,
  VALID_GEMINI_VOICES,
  VOICE_MAP,
  resolveVoice,
} from '../src/server/app';

export {
  app,
  getAiClient,
  extractJson,
  summarizeGeminiErrorPt,
  classifyGeminiError,
  ensureWavBase64,
  VALID_GEMINI_VOICES,
  VOICE_MAP,
  resolveVoice,
};

// Export handler for Vercel Serverless Function directly
export default app;
