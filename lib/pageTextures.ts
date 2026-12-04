import * as THREE from "three";
import { site } from "@/content/site";
import { sectionTabs } from "@/lib/sections";

/**
 * Draws each folder "page" to a canvas so the 3D paper actually carries
 * readable content. 1024x700 keeps text crisp at the folder's on-screen size.
 */

const W = 1024;
const H = 700;
const M = 76;

type Ctx = CanvasRenderingContext2D;

function newCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  return canvas;
}

function paperBase(ctx: Ctx) {
  ctx.fillStyle = "#f4ead6";
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 2600; i++) {
    const v = Math.floor(120 + Math.random() * 90);
    ctx.fillStyle = `rgba(${v},${v - 15},${v - 40},${Math.random() * 0.05})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, Math.random() * 1.6, Math.random() * 1.6);
  }

  // edge shading
  const edge = ctx.createLinearGradient(0, 0, W, H);
  edge.addColorStop(0, "rgba(120,90,50,0.05)");
  edge.addColorStop(0.5, "rgba(255,255,255,0)");
  edge.addColorStop(1, "rgba(120,90,50,0.08)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, W, H);

  // dog-eared corner
  ctx.fillStyle = "#e6d6b3";
  ctx.beginPath();
  ctx.moveTo(W - 74, H);
  ctx.lineTo(W, H - 74);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(120,90,50,0.2)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W - 74, H);
  ctx.lineTo(W, H - 74);
  ctx.stroke();
}

function header(ctx: Ctx, index: string, title: string) {
  ctx.fillStyle = "#b23a2e";
  ctx.font = '700 20px "Courier New", monospace';
  ctx.fillText(`SECTION ${index}`, M, M + 6);

  ctx.fillStyle = "rgba(43,33,24,0.32)";
  ctx.font = '15px "Courier New", monospace';
  ctx.textAlign = "right";
  ctx.fillText("DRAG TO TURN →", W - M, M + 6);
  ctx.textAlign = "left";

  ctx.fillStyle = "#2b2118";
  ctx.font = '700 66px Georgia, "DejaVu Serif", serif';
  ctx.fillText(title, M, M + 86);

  ctx.strokeStyle = "rgba(43,33,24,0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(M, M + 116);
  ctx.lineTo(W - M, M + 116);
  ctx.stroke();
}

function footer(ctx: Ctx, page: number) {
  ctx.fillStyle = "rgba(43,33,24,0.42)";
  ctx.font = '18px "Courier New", monospace';
  ctx.fillText("OSTINE CHEN · CASE FILE № 001", M, H - 46);

  ctx.textAlign = "right";
  ctx.fillText(`${String(page + 1).padStart(2, "0")} / 06`, W - M, H - 46);
  ctx.textAlign = "left";
}

function wrap(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
) {
  const words = text.split(" ");
  let line = "";
  let lines = 0;
  let cursorY = y;

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cursorY);
      line = word;
      cursorY += lineHeight;
      lines += 1;
      if (lines >= maxLines) return cursorY;
    } else {
      line = test;
    }
  }

  if (line) {
    ctx.fillText(line, x, cursorY);
    cursorY += lineHeight;
  }
  return cursorY;
}

function about(ctx: Ctx) {
  ctx.fillStyle = "rgba(43,33,24,0.9)";
  ctx.font = '30px Georgia, "DejaVu Serif", serif';
  wrap(ctx, site.intro, M, M + 178, W - M * 2, 43, 3);

  ctx.font = 'italic 27px Georgia, "DejaVu Serif", serif';
  ctx.fillStyle = "rgba(43,33,24,0.62)";
  ctx.fillText(
    "Most of what I build lands somewhere between a tool and a toy.",
    M,
    M + 330,
  );

  // facts
  const top = H - 250;
  site.facts.forEach((fact, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = M + col * 430;
    const y = top + row * 78;

    ctx.fillStyle = "rgba(43,33,24,0.42)";
    ctx.font = '16px "Courier New", monospace';
    ctx.fillText(fact.label.toUpperCase(), x, y);

    ctx.fillStyle = "rgba(43,33,24,0.9)";
    ctx.font = '26px Georgia, "DejaVu Serif", serif';
    ctx.fillText(fact.value, x, y + 30);
  });

  ctx.font = '32px "Comic Sans MS", cursive';
  ctx.fillStyle = "rgba(43,33,24,0.55)";
  ctx.fillText("— currently reading: papers I should have read sooner.", M, H - 108);
}

function work(ctx: Ctx) {
  const start = M + 160;
  const rowHeight = 104;

  site.projects.forEach((project, i) => {
    const y = start + i * rowHeight;

    ctx.fillStyle = "rgba(43,33,24,0.35)";
    ctx.font = '16px "Courier New", monospace';
    ctx.fillText(String(i + 1).padStart(2, "0"), M, y);

    ctx.fillStyle = "#2b2118";
    ctx.font = '700 32px Georgia, "DejaVu Serif", serif';
    ctx.fillText(project.title, M + 46, y);

    ctx.fillStyle = "rgba(43,33,24,0.45)";
    ctx.font = '16px "Courier New", monospace';
    ctx.textAlign = "right";
    ctx.fillText(project.year, W - M, y);
    ctx.textAlign = "left";

    ctx.fillStyle = "rgba(43,33,24,0.62)";
    ctx.font = '21px Georgia, "DejaVu Serif", serif';
    wrap(ctx, project.summary, M + 46, y + 28, W - M * 2 - 80, 26, 1);

    ctx.fillStyle = "rgba(43,33,24,0.35)";
    ctx.font = '15px "Courier New", monospace';
    ctx.fillText(project.stack.join("  ·  "), M + 46, y + 56);

    ctx.strokeStyle = "rgba(43,33,24,0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(M, y + 74);
    ctx.lineTo(W - M, y + 74);
    ctx.stroke();
  });
}

function writing(ctx: Ctx) {
  const start = M + 160;

  site.posts.forEach((post, i) => {
    const y = start + i * 122;

    ctx.fillStyle = "rgba(43,33,24,0.35)";
    ctx.font = '15px "Courier New", monospace';
    ctx.fillText(post.date.replaceAll("-", " · "), M, y);

    ctx.fillStyle = "#2b2118";
    ctx.font = '700 32px Georgia, "DejaVu Serif", serif';
    ctx.fillText(post.title, M, y + 38);

    ctx.fillStyle = "rgba(43,33,24,0.6)";
    ctx.font = '19px Georgia, "DejaVu Serif", serif';
    wrap(ctx, post.summary, M, y + 66, W - M * 2 - 120, 24, 1);

    ctx.fillStyle = "rgba(43,33,24,0.35)";
    ctx.font = '14px "Courier New", monospace';
    ctx.fillText(`${post.readingTime.toUpperCase()} READ`, W - M - 110, y + 38);
  });
}

function resume(ctx: Ctx) {
  ctx.fillStyle = "#2b2118";
  ctx.font = '700 34px Georgia, "DejaVu Serif", serif';
  ctx.fillText("Ostine Chen — Software Engineer", M, M + 170);

  ctx.fillStyle = "rgba(43,33,24,0.7)";
  ctx.font = '21px Georgia, "DejaVu Serif", serif';
  wrap(
    ctx,
    "Building web tools and ML experiments. Comfortable across the stack, happiest somewhere near a model or a canvas.",
    M,
    M + 210,
    520,
    28,
    3,
  );

  const skills = [
    "TypeScript / JavaScript",
    "Python",
    "React · Next.js",
    "PyTorch · scikit-learn",
    "Postgres · SQL",
    "Three.js / WebGL",
  ];

  ctx.fillStyle = "rgba(43,33,24,0.35)";
  ctx.font = '16px "Courier New", monospace';
  ctx.fillText("SELECTED SKILLS", 660, M + 170);

  skills.forEach((skill, i) => {
    const y = M + 206 + i * 34;
    ctx.fillStyle = "#b23a2e";
    ctx.font = '16px "Courier New", monospace';
    ctx.fillText("✳", 660, y);
    ctx.fillStyle = "rgba(43,33,24,0.78)";
    ctx.font = '18px Georgia, "DejaVu Serif", serif';
    ctx.fillText(skill, 684, y);
  });

  ctx.fillStyle = "rgba(178,58,46,0.65)";
  ctx.font = '700 15px "Courier New", monospace';
  ctx.fillText("PDF AVAILABLE ON REQUEST", M, H - 120);
}

function gallery(ctx: Ctx) {
  const frames = [
    { label: "train in the countryside", tint: "#b08a5a" },
    { label: "untitled", tint: "#8f9a84" },
    { label: "untitled", tint: "#a88b7d" },
    { label: "untitled", tint: "#8d93a3" },
  ];

  frames.forEach((frame, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = M + col * 440;
    const y = M + 156 + row * 210;

    ctx.fillStyle = "#fbf5e6";
    ctx.fillRect(x, y, 380, 178);
    ctx.fillStyle = frame.tint;
    ctx.fillRect(x + 10, y + 10, 360, 132);

    ctx.fillStyle = "rgba(43,33,24,0.45)";
    ctx.font = '15px "Courier New", monospace';
    ctx.fillText(frame.label, x + 12, y + 168);
  });

  ctx.fillStyle = "rgba(43,33,24,0.45)";
  ctx.font = 'italic 22px Georgia, "DejaVu Serif", serif';
  ctx.fillText("the print room is downstairs — see the site.", M, H - 110);
}

function contact(ctx: Ctx) {
  ctx.fillStyle = "rgba(43,33,24,0.8)";
  ctx.font = '26px Georgia, "DejaVu Serif", serif';
  ctx.fillText("Say hello about a project, a job, or a good paper.", M, M + 180);

  ctx.fillStyle = "#b23a2e";
  ctx.font = '700 46px Georgia, "DejaVu Serif", serif';
  ctx.fillText(site.email, M, M + 246);

  site.socials.forEach((social, i) => {
    const y = M + 320 + i * 42;
    ctx.fillStyle = "rgba(43,33,24,0.4)";
    ctx.font = '15px "Courier New", monospace';
    ctx.fillText(social.label.toUpperCase(), M, y);

    ctx.fillStyle = "rgba(43,33,24,0.75)";
    ctx.font = '20px "Courier New", monospace';
    ctx.fillText(social.handle, M + 150, y);
  });

  ctx.fillStyle = "rgba(178,58,46,0.55)";
  ctx.font = '700 15px "Courier New", monospace';
  ctx.fillText("PLACEHOLDER CONTACT DETAILS", M, H - 120);
}

const painters: Record<string, (ctx: Ctx) => void> = {
  about,
  work,
  writing,
  resume,
  gallery,
  contact,
};

const cache = new Map<string, THREE.CanvasTexture>();

export function makePageTexture(id: string) {
  const cached = cache.get(id);
  if (cached) return cached;

  const section = sectionTabs.find((tab) => tab.id === id) ?? sectionTabs[0];
  const canvas = newCanvas();
  const ctx = canvas.getContext("2d")!;

  paperBase(ctx);
  header(ctx, section.index, section.label);
  painters[section.id]?.(ctx);
  footer(ctx, sectionTabs.indexOf(section));

  if (id === "about") (window as unknown as { __pageCanvas?: HTMLCanvasElement }).__pageCanvas = canvas;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  cache.set(id, texture);
  return texture;
}
