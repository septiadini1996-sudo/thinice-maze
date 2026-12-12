// Wind ambience: slow filtered noise under the skating.
let started = false;
export function startWindAmbience() {
  if (started) return;
  started = true;
  try {
    const context = new AudioContext();
    const buffer = context.createBuffer(1, 44100 * 2, 44100);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      last = last * 0.98 + (Math.random() * 2 - 1) * 0.02;
      data[i] = last * 3;
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const gain = context.createGain();
    gain.gain.value = 0.05;
    source.connect(gain).connect(context.destination);
    source.start();
  } catch { /* ambience is decoration; silence is fine */ }
}
