import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const OUTPUTS = [
  { size: 180, filename: "favicon-180.png" },
  { size: 32, filename: "favicon-32.png" },
  { size: 16, filename: "favicon-16.png" },
];

function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function mix(a, b, t) {
  return a + (b - a) * t;
}

function mixColor(a, b, t) {
  return [
    mix(a[0], b[0], t),
    mix(a[1], b[1], t),
    mix(a[2], b[2], t),
    mix(a[3], b[3], t),
  ];
}

function alphaBlend(base, over) {
  const oa = over[3];
  const ba = base[3];
  const outA = oa + ba * (1 - oa);

  if (outA <= 0) {
    return [0, 0, 0, 0];
  }

  return [
    (over[0] * oa + base[0] * ba * (1 - oa)) / outA,
    (over[1] * oa + base[1] * ba * (1 - oa)) / outA,
    (over[2] * oa + base[2] * ba * (1 - oa)) / outA,
    outA,
  ];
}

function radialGradient(x, y, cx, cy, radius, inner, outer) {
  const dx = x - cx;
  const dy = y - cy;
  const distance = Math.sqrt(dx * dx + dy * dy);
  const t = clamp(distance / radius);
  return mixColor(inner, outer, t);
}

function drawIcon(size) {
  const data = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  const outerRadius = size / 2 - 0.5;
  const ringRadius = size * 0.34375;
  const ringHalfWidth = Math.max(0.6, size * 0.0118);
  const gapCenter = -Math.PI / 2 + 0.48;
  const gapHalfAngle = (20 * Math.PI) / 180 / 2;
  const satelliteAngle = -0.56;
  const satelliteX = cx + Math.cos(satelliteAngle) * ringRadius;
  const satelliteY = cy + Math.sin(satelliteAngle) * ringRadius;
  const centerGlowRadius = size * 0.12;
  const satelliteGlowRadius = size * 0.135;
  const bgInner = [7, 16, 24, 1];
  const bgOuter = [2, 6, 10, 1];

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const px = x + 0.5;
      const py = y + 0.5;
      let color = radialGradient(px, py, size * 0.38, size * 0.28, size * 0.86, bgInner, bgOuter);

      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > outerRadius) {
        color = [0, 0, 0, 0];
      } else {
        const glass = radialGradient(px, py, size * 0.32, size * 0.28, size * 0.32, [255, 255, 255, 0.12], [223, 255, 245, 0]);
        color = alphaBlend(color, glass);

        const vignetteAlpha = smoothstep(outerRadius * 0.68, outerRadius, dist) * 0.34;
        color = alphaBlend(color, [0, 0, 0, vignetteAlpha]);

        const angle = Math.atan2(dy, dx);
        let delta = Math.atan2(Math.sin(angle - gapCenter), Math.cos(angle - gapCenter));
        delta = Math.abs(delta);
        const ringDistance = Math.abs(dist - ringRadius);
        if (ringDistance <= ringHalfWidth && delta > gapHalfAngle) {
          const edgeAlpha = (1 - smoothstep(ringHalfWidth * 0.35, ringHalfWidth, ringDistance)) * 0.35;
          color = alphaBlend(color, [120, 255, 220, edgeAlpha]);
        }

        const centerGlow = 1 - clamp(dist / centerGlowRadius);
        if (centerGlow > 0) {
          color = alphaBlend(color, [159, 255, 224, Math.pow(centerGlow, 2.2) * 0.18]);
        }
        if (dist <= Math.max(1.15, size * 0.032)) {
          color = alphaBlend(color, [159, 255, 224, 0.98]);
        }

        const sdx = px - satelliteX;
        const sdy = py - satelliteY;
        const satelliteDist = Math.sqrt(sdx * sdx + sdy * sdy);
        const satelliteGlow = 1 - clamp(satelliteDist / satelliteGlowRadius);
        if (satelliteGlow > 0) {
          color = alphaBlend(color, [142, 255, 223, Math.pow(satelliteGlow, 2) * 0.22]);
        }
        if (satelliteDist <= Math.max(1.3, size * 0.036)) {
          color = alphaBlend(color, [236, 255, 248, 1]);
        }

        const hx1 = size * 0.27;
        const hy1 = size * 0.29;
        const hx2 = size * 0.48;
        const hy2 = size * 0.25;
        const lineDX = hx2 - hx1;
        const lineDY = hy2 - hy1;
        const lineLengthSq = lineDX * lineDX + lineDY * lineDY;
        const t = clamp(((px - hx1) * lineDX + (py - hy1) * lineDY) / lineLengthSq);
        const lx = hx1 + lineDX * t;
        const ly = hy1 + lineDY * t;
        const lineDist = Math.sqrt((px - lx) ** 2 + (py - ly) ** 2);
        if (lineDist <= Math.max(0.55, size * 0.012)) {
          const lineAlpha = (1 - smoothstep(0, Math.max(0.55, size * 0.012), lineDist)) * 0.12;
          color = alphaBlend(color, [255, 255, 255, lineAlpha]);
        }
      }

      const idx = (y * size + x) * 4;
      data[idx] = Math.round(clamp(color[0], 0, 255));
      data[idx + 1] = Math.round(clamp(color[1], 0, 255));
      data[idx + 2] = Math.round(clamp(color[2], 0, 255));
      data[idx + 3] = Math.round(clamp(color[3], 0, 1) * 255);
    }
  }

  return data;
}

function crc32(buffer) {
  let crc = 0xffffffff;

  for (let i = 0; i < buffer.length; i += 1) {
    crc ^= buffer[i];
    for (let j = 0; j < 8; j += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const lengthBuffer = Buffer.alloc(4);
  lengthBuffer.writeUInt32BE(data.length, 0);
  const crcBuffer = Buffer.alloc(4);
  const crc = crc32(Buffer.concat([typeBuffer, data]));
  crcBuffer.writeUInt32BE(crc, 0);
  return Buffer.concat([lengthBuffer, typeBuffer, data, crcBuffer]);
}

function encodePNG(size, rgba) {
  const rows = [];
  for (let y = 0; y < size; y += 1) {
    const start = y * size * 4;
    const row = rgba.subarray(start, start + size * 4);
    rows.push(Buffer.concat([Buffer.from([0]), row]));
  }

  const raw = Buffer.concat(rows);
  const compressed = zlib.deflateSync(raw, { level: 9 });
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    signature,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", compressed),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

const publicDir = path.join(process.cwd(), "public");
fs.mkdirSync(publicDir, { recursive: true });

for (const output of OUTPUTS) {
  const rgba = drawIcon(output.size);
  const png = encodePNG(output.size, rgba);
  fs.writeFileSync(path.join(publicDir, output.filename), png);
  console.log(`Generated ${output.filename}`);
}
