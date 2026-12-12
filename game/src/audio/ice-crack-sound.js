// Ice crack sound: short filtered noise snap, no audio files.
let audioContext = null;
export function playCrackSound() {
  try {
    audioContext = audioContext || new AudioContext();
    const buffer = audioContext.createBuffer(1, 2205, 44100);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    const filter = audioContext.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1800;
    const gain = audioContext.createGain();
    gain.gain.value = 0.12;
    source.connect(filter).connect(gain).connect(audioContext.destination);
    source.start();
  } catch { /* sound is decoration; silence is fine */ }
}
