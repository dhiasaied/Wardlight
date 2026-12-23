import { useEffect, useState } from 'react';
import { VOICES } from '../i18n/tr.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
export const canSpeak = Boolean(synth);
export const voiceFor = (lang) => { const list = synth?.getVoices() || []; return list.find((v) => v.lang.replace('_', '-') === VOICES[lang]) || list.find((v) => v.lang.slice(0, 2) === lang); };
/** Uses the voices installed on the device. Long texts are cut into sentences, which some browsers need. */
export function speak(text, lang = 'en', { rate = 0.92, onEnd } = {}) {
  if (!synth) { onEnd?.(); return; }
  synth.cancel();
  const parts = text.match(/[^.!?؟]+[.!?؟]*/g) || [text]; const voice = voiceFor(lang);
  parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p.trim()); u.lang = VOICES[lang]; if (voice) u.voice = voice; u.rate = rate; if (i === parts.length - 1) { u.onend = onEnd; u.onerror = onEnd; } synth.speak(u); });
}
export const hush = () => synth?.cancel();
/** Voices arrive a moment after the page in some browsers. */
export function useVoice(lang) {
  const [v, setV] = useState(() => Boolean(voiceFor(lang)));
  useEffect(() => { const look = () => setV(Boolean(voiceFor(lang))); look(); synth?.addEventListener?.('voiceschanged', look); return () => synth?.removeEventListener?.('voiceschanged', look); }, [lang]);
  return v;
}
