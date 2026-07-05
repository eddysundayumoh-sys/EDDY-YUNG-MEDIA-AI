// Web Audio Synthesizer for EDDY YUNG AI Voice & Music Preview

class AudioController {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  // Play a quick futuristic UI sound
  public playSound(type: 'click' | 'success' | 'generate') {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      const now = this.ctx.currentTime;

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'generate') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(880, now + 0.2);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      }
    } catch (e) {
      console.warn('Audio play error:', e);
    }
  }

  // Simulate AI Music preview based on genre
  public playMusicPreview(genre: string) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      
      // Different chord intervals for different genres
      let freqs = [261.63, 329.63, 392.00, 493.88]; // Cmaj7 default
      if (genre.toLowerCase().includes('afrobeats')) {
        freqs = [293.66, 349.23, 440.00, 523.25]; // Dm7 upbeat
      } else if (genre.toLowerCase().includes('cinematic')) {
        freqs = [130.81, 196.00, 261.63, 311.13]; // Cm dramatic
      } else if (genre.toLowerCase().includes('lo-fi')) {
        freqs = [246.94, 293.66, 369.99, 440.00]; // Bm7 warm
      }

      freqs.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.0, now + idx * 0.1);
        gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.1 + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 1.8);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 1.8);
      });
    } catch (e) {
      console.warn('Music synth error:', e);
    }
  }

  // Speak text using browser Web Speech API
  public speakText(text: string, voiceProfile: string = 'American Female', rate: number = 1.0, pitch: number = 1.0) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser environment.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = pitch;

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      if (voiceProfile.toLowerCase().includes('british')) {
        utterance.voice = voices.find(v => v.lang.includes('en-GB')) || null;
      } else if (voiceProfile.toLowerCase().includes('male')) {
        utterance.voice = voices.find(v => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('daniel')) || null;
      }
    }
    window.speechSynthesis.speak(utterance);
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

export const audioController = new AudioController();
