"use client";
/**
 * A short vertical video made in the browser: a canvas (the phrase, a big number, a moving waveform, who's speaking)
 * recorded together with the sounds, one after another. Used for "London vs me" on the score card and for "Day 1 vs
 * today" in Mi progreso. Shared through the phone's share sheet, or downloaded.
 */

/** Wrap text across lines on a canvas. */
export function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, w: number, lh: number) {
  let lineText = "";
  for (const word of text.split(" ")) {
    const t = lineText ? `${lineText} ${word}` : word;
    if (g.measureText(t).width > w && lineText) {
      g.fillText(lineText, x, y);
      y += lh;
      lineText = word;
    } else lineText = t;
  }
  g.fillText(lineText, x, y);
}

export type ClipPart = { label: string; src: string | Blob; color?: string; big?: string };

export async function makeClip(o: { parts: ClipPart[]; quote: string; big: string; file: string; text: string }): Promise<void> {
  const c = document.createElement("canvas");
  c.width = 720;
  c.height = 1280;
  const g = c.getContext("2d")!;
  const ac = new AudioContext();
  try {
    const dest = ac.createMediaStreamDestination();
    const an = ac.createAnalyser();
    an.fftSize = 1024;
    an.connect(dest);
    const load = async (src: string | Blob) => ac.decodeAudioData(await (typeof src === "string" ? await fetch(src) : src).arrayBuffer());
    const bufs: (ClipPart & { buf: AudioBuffer })[] = [];
    for (const p of o.parts) bufs.push({ ...p, buf: await load(p.src) });
    const stream = new MediaStream([...c.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
    // MP4 where the phone can (iPhone, newer Chrome): plays everywhere, WhatsApp included; WebM otherwise.
    const mime = ["video/mp4;codecs=avc1,mp4a", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm"].find((t) => typeof MediaRecorder.isTypeSupported === "function" && MediaRecorder.isTypeSupported(t));
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    const done = new Promise<void>((r) => (rec.onstop = () => r()));
    rec.start();
    const wave = new Uint8Array(an.fftSize);
    let now: (ClipPart & { buf: AudioBuffer }) | null = null;
    let on = true;
    const draw = () => {
      if (!on) return;
      g.fillStyle = "#14112b";
      g.fillRect(0, 0, 720, 1280);
      g.fillStyle = "#b9a7ff";
      g.font = "700 30px system-ui";
      g.fillText("LOOP DECK · LONDON ENGLISH", 50, 110);
      g.fillStyle = "#ffffff";
      g.font = "800 48px system-ui";
      wrap(g, `“${o.quote}”`, 50, 230, 620, 58);
      g.fillStyle = now?.color || "#8d7bff";
      g.font = "900 150px system-ui";
      g.fillText(now?.big || o.big, 50, 1060);
      g.fillStyle = "#e9e6ff";
      g.font = "700 40px system-ui";
      g.fillText(now?.label || "", 50, 560);
      an.getByteTimeDomainData(wave);
      g.strokeStyle = now?.color || "#8d7bff";
      g.lineWidth = 6;
      g.beginPath();
      for (let i = 0; i < wave.length; i += 8) {
        const x = 50 + (i / wave.length) * 620;
        const y = 760 + ((wave[i]! - 128) / 128) * 160;
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.stroke();
      requestAnimationFrame(draw);
    };
    draw();
    for (const part of bufs) {
      now = part;
      const src = ac.createBufferSource();
      src.buffer = part.buf;
      src.connect(an);
      await new Promise<void>((r) => {
        src.onended = () => r();
        src.start();
      });
      await new Promise((r) => setTimeout(r, 400));
    }
    on = false;
    rec.stop();
    await done;
    const blob = new Blob(chunks, { type: rec.mimeType || "video/webm" });
    const ext = blob.type.includes("mp4") ? "mp4" : "webm";
    const file = new File([blob], `${o.file}.${ext}`, { type: blob.type });
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text: o.text }).catch(() => {});
    else {
      const l = document.createElement("a");
      l.href = URL.createObjectURL(blob);
      l.download = file.name;
      l.click();
    }
  } finally {
    void ac.close();
  }
}
