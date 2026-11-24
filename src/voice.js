import { parseVoiceCommand } from './coach-ai.js';

/** @typedef {(cmd: ReturnType<typeof parseVoiceCommand>, raw: string) => void} VoiceHandler */

let recognition = null;
let listening = false;
let synthVoice = null;

/**
 * @returns {boolean}
 */
export function speechSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

/**
 * @returns {boolean}
 */
export function ttsSupported() {
  return !!window.speechSynthesis;
}

function getZhVoice() {
  if (synthVoice) return synthVoice;
  const voices = window.speechSynthesis?.getVoices?.() ?? [];
  synthVoice =
    voices.find((v) => v.lang === 'zh-CN') ||
    voices.find((v) => v.lang.startsWith('zh') && v.localService) ||
    voices.find((v) => v.lang.startsWith('zh')) ||
    null;
  return synthVoice;
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    synthVoice = null;
    getZhVoice();
  };
}

/**
 * @param {string} text
 * @param {{ rate?: number, pitch?: number }} [opts]
 */
export function speak(text, opts = {}) {
  if (!ttsSupported() || !text) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = 'zh-CN';
  utt.rate = opts.rate ?? 0.95;
  utt.pitch = opts.pitch ?? 1;
  const v = getZhVoice();
  if (v) utt.voice = v;
  window.speechSynthesis.speak(utt);
}

/**
 * @param {VoiceHandler} onCommand
 * @returns {{ start: () => Promise<boolean>, stop: () => void, isListening: () => boolean }}
 */
export function createVoiceControl(onCommand) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    return {
      start: async () => false,
      stop: () => {},
      isListening: () => false,
    };
  }

  recognition = new SR();
  recognition.lang = 'zh-CN';
  recognition.continuous = true;
  recognition.interimResults = false;

  recognition.onresult = (ev) => {
    const last = ev.results[ev.results.length - 1];
    if (!last?.isFinal) return;
    const text = last[0].transcript.trim();
    const cmd = parseVoiceCommand(text);
    if (cmd) onCommand(cmd, text);
  };

  recognition.onerror = () => {
    listening = false;
  };

  recognition.onend = () => {
    if (listening) {
      try {
        recognition.start();
      } catch {
        listening = false;
      }
    }
  };

  return {
    async start() {
      try {
        recognition.start();
        listening = true;
        return true;
      } catch {
        listening = false;
        return false;
      }
    },
    stop() {
      listening = false;
      try {
        recognition.stop();
      } catch {
        /* ignore */
      }
    },
    isListening: () => listening,
  };
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel?.();
}
