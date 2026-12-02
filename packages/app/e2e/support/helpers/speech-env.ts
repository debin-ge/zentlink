const LOCAL_SPEECH_ENV_KEYS = [
  "ZENTLINK_LOCAL_MODELS_DIR",
  "ZENTLINK_DICTATION_LOCAL_STT_MODEL",
  "ZENTLINK_VOICE_LOCAL_STT_MODEL",
  "ZENTLINK_VOICE_LOCAL_TTS_MODEL",
  "ZENTLINK_VOICE_LOCAL_TTS_SPEAKER_ID",
  "ZENTLINK_VOICE_LOCAL_TTS_SPEED",
] as const;

const DISABLED_E2E_SPEECH_ENV = {
  ZENTLINK_DICTATION_ENABLED: "0",
  ZENTLINK_VOICE_MODE_ENABLED: "0",
  ZENTLINK_DICTATION_STT_PROVIDER: "openai",
  ZENTLINK_VOICE_TURN_DETECTION_PROVIDER: "openai",
  ZENTLINK_VOICE_STT_PROVIDER: "openai",
  ZENTLINK_VOICE_TTS_PROVIDER: "openai",
} as const;

export function withDisabledE2ESpeechEnv(env: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  // Default app E2E does not cover speech flows; keep restarts from starting
  // background local-model downloads for unrelated tests.
  const next: NodeJS.ProcessEnv = {
    ...env,
    ...DISABLED_E2E_SPEECH_ENV,
  };

  for (const key of LOCAL_SPEECH_ENV_KEYS) {
    delete next[key];
  }

  return next;
}
