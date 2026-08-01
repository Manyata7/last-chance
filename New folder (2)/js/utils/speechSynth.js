/**
 * Web Speech API Engine for Narrating Lessons, Stories, and Mascot Speech
 */
class SpeechSynthesizer {
  constructor() {
    this.synth = window.speechSynthesis || null;
    this.speaking = false;
    this.voices = [];
    
    if (this.synth) {
      this.loadVoices();
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices() {
    if (this.synth) {
      this.voices = this.synth.getVoices();
    }
  }

  speak(text, lang = 'en-US', onEnd = null) {
    if (!this.synth || window.soundEngine?.muted) {
      if (onEnd) onEnd();
      return;
    }

    this.stop(); // Stop any ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.88; // Slow, friendly pace for kids
    utterance.pitch = 1.1; // Warm, friendly pitch

    // Try to find matching voice
    const voice = this.voices.find(v => v.lang.startsWith(lang.split('-')[0])) || this.voices[0];
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      this.speaking = false;
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      this.speaking = false;
      if (onEnd) onEnd();
    };

    this.speaking = true;
    this.synth.speak(utterance);
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
      this.speaking = false;
    }
  }
}

window.speechEngine = new SpeechSynthesizer();
