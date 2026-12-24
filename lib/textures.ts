import * as THREE from "three";

/**
 * Procedural canvas textures — keeps the scene asset-free and fast.
 * Everything here must only run in the browser.
 */

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function makeCanvas(width: number, height = width) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function toTexture(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function fillNoise(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  count: number,
  alpha = 0.05,
) {
  for (let i = 0; i < count; i++) {
    const value = Math.floor(rand(90, 190));
    ctx.fillStyle = `rgba(${value},${value - 15},${value - 35},${Math.random() * alpha})`;
    const size = rand(0.4, 1.8);
    ctx.fillRect(Math.random() * width, Math.random() * height, size, size);
  }
}

export function makePaperTexture(base = "#f2e8d5") {
  const size = 512;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  fillNoise(ctx, size, size, 3200, 0.06);

  // paper fibres
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.strokeStyle = `rgba(120,95,60,${Math.random() * 0.05})`;
    ctx.lineWidth = rand(0.4, 1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(-44, 44), y + rand(-5, 5));
    ctx.stroke();
  }

  // a few faint age spots
  for (let i = 0; i < 12; i++) {
    const radius = rand(8, 34);
    const gradient = ctx.createRadialGradient(
      Math.random() * size,
      Math.random() * size,
      0,
      Math.random() * size,
      Math.random() * size,
      radius,
    );
    gradient.addColorStop(0, "rgba(150,115,70,0.05)");
    gradient.addColorStop(1, "rgba(150,115,70,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  return toTexture(canvas);
}

export function makeWoodTexture() {
  const size = 1024;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#7d5c3e";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 260; i++) {
    const y = Math.random() * size;
    const dark = Math.random() > 0.5;
    ctx.strokeStyle = dark
      ? `rgba(52,34,20,${rand(0.04, 0.16)})`
      : `rgba(190,150,100,${rand(0.03, 0.1)})`;
    ctx.lineWidth = rand(1, 4.5);
    ctx.beginPath();
    for (let x = 0; x <= size; x += 12) {
      const yy = y + Math.sin(x * 0.008 + i) * rand(2, 12) + Math.sin(x * 0.05 + i) * 1.2;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // knots
  for (let i = 0; i < 5; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const radius = rand(14, 46);
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, "rgba(40,24,12,0.35)");
    gradient.addColorStop(0.55, "rgba(60,38,20,0.18)");
    gradient.addColorStop(1, "rgba(60,38,20,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  fillNoise(ctx, size, size, 5000, 0.05);

  const texture = toTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.5, 2.5);
  return texture;
}

export function makeGlowTexture() {
  const size = 256;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,201,122,0.5)");
  gradient.addColorStop(0.45, "rgba(255,180,94,0.18)");
  gradient.addColorStop(1, "rgba(255,180,94,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return toTexture(canvas);
}

/** The label pasted on the folder's front cover. */
export function makeCoverLabelTexture(name: string, subtitle: string) {
  const width = 512;
  const height = 320;
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, width, height);

  // paper label
  ctx.fillStyle = "#f8f1df";
  ctx.fillRect(18, 18, width - 36, height - 36);
  ctx.strokeStyle = "rgba(43,33,24,0.22)";
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, width - 36, height - 36);

  // red margin line
  ctx.strokeStyle = "rgba(178,58,46,0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(44, 66);
  ctx.lineTo(width - 40, 66);
  ctx.stroke();

  // name and subtitle share the inner width; shrink to fit instead of clipping
  const textX = 44;
  const maxTextWidth = width - textX - 40;

  const fitFont = (text: string, weight: string, family: string, maxSize: number, minSize: number) => {
    let size = maxSize;
    ctx.font = `${weight} ${size}px ${family}`;
    while (size > minSize && ctx.measureText(text).width > maxTextWidth) {
      size -= 2;
      ctx.font = `${weight} ${size}px ${family}`;
    }
    return size;
  };

  ctx.fillStyle = "#2b2118";
  fitFont(name, "700", 'Georgia, "DejaVu Serif", serif', 76, 34);
  ctx.textBaseline = "alphabetic";
  ctx.fillText(name, textX, 146);

  ctx.fillStyle = "rgba(43,33,24,0.6)";
  fitFont(subtitle, "400", '"Courier New", monospace', 24, 13);
  ctx.fillText(subtitle, textX + 2, 190);

  // faux stamp, tucked into the lower right with room to breathe
  ctx.save();
  ctx.translate(width - 116, height - 66);
  ctx.rotate(-0.12);
  ctx.strokeStyle = "rgba(178,58,46,0.75)";
  ctx.lineWidth = 4;
  ctx.strokeRect(-78, -30, 156, 60);
  ctx.fillStyle = "rgba(178,58,46,0.75)";
  ctx.font = '700 22px "Courier New", monospace';
  ctx.textAlign = "center";
  ctx.fillText("CASE FILE", 0, 8);
  ctx.restore();

  // punch holes
  ctx.fillStyle = "#d9b382";
  [140, 260].forEach((y) => {
    ctx.beginPath();
    ctx.arc(30, y, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  return toTexture(canvas);
}

/** A small divider-tab label. */
export function makeTabTexture(label: string, accent: string) {
  const width = 256;
  const height = 64;
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#f6eeda";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 12, height);

  ctx.fillStyle = "rgba(43,33,24,0.85)";
  ctx.font = '700 30px "Courier New", monospace';
  ctx.textBaseline = "middle";
  ctx.fillText(label.toUpperCase(), 30, height / 2 + 2);

  return toTexture(canvas);
}
