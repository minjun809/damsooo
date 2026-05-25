let audioCtx: AudioContext | null = null;
let bellInterval: any = null;
let gainNode: GainNode | null = null;

// Clean pentatonic scale frequencies for a soothing Korean gayageum/ceramic bell feeling
const PENTATONIC = [220, 247.5, 293.3, 330, 392, 440, 495, 586.6, 660];

function playSoftChime() {
  if (!audioCtx || audioCtx.state === "suspended") return;
  
  try {
    const now = audioCtx.currentTime;
    
    // Select random frequency and subtle harmonics
    const baseFreq = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
    
    // Create base oscillator (soft triangle wave)
    const osc1 = audioCtx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(baseFreq, now);
    
    // Create overtone (softer chime)
    const osc2 = audioCtx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(baseFreq * 1.5, now);

    const chimeGain = audioCtx.createGain();
    // Soft attack, slow majestic decay
    chimeGain.gain.setValueAtTime(0.0, now);
    chimeGain.gain.linearRampToValueAtTime(0.04, now + 0.3);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.0);
    
    osc1.connect(chimeGain);
    osc2.connect(chimeGain);
    chimeGain.connect(gainNode!);
    
    osc1.start(now);
    osc2.start(now);
    
    osc1.stop(now + 5.5);
    osc2.stop(now + 5.5);
  } catch (err) {
    console.error("Soft sound error:", err);
  }
}

export function startAmbientAudio() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    
    // Global gain for overall master volume dampener
    gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.4, audioCtx.currentTime + 1.5); // Smooth fade in
    gainNode.connect(audioCtx.destination);
    
    // Initial triggers
    playSoftChime();
    setTimeout(() => playSoftChime(), 1500);
    
    // Create interval loop
    bellInterval = setInterval(() => {
      playSoftChime();
    }, 4000); // Ticking every 4s organically
    
    return true;
  } catch (err) {
    console.warn("AudioContext not supported or blocked by security policies", err);
    return false;
  }
}

export function stopAmbientAudio() {
  if (bellInterval) {
    clearInterval(bellInterval);
    bellInterval = null;
  }
  
  if (audioCtx && gainNode) {
    try {
      const now = audioCtx.currentTime;
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.linearRampToValueAtTime(0.0, now + 0.5); // Smooth fade out
      setTimeout(() => {
        if (audioCtx && audioCtx.state !== "closed") {
          audioCtx.suspend();
        }
      }, 600);
    } catch (e) {
      console.warn("Error stopping audio", e);
    }
  }
}
