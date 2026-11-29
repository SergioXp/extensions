#!/usr/bin/env node
/**
 * Genera los PNG de X Focus sin dependencias externas.
 * Dibuja una columna central blanca entre dos paneles azules con chevrones.
 * Uso: node tools/make-icons.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const SIZES = [16, 24, 32, 48, 128];
const SS = 4;
const AA = 0.008;

function clamp(n, min = 0, max = 1) {
  return Math.max(min, Math.min(max, n));
}

function sdRoundRect(x, y, cx, cy, hx, hy, r) {
  const qx = Math.abs(x - cx) - hx + r;
  const qy = Math.abs(y - cy) - hy + r;
  const ax = Math.max(qx, 0);
  const ay = Math.max(qy, 0);
  return Math.sqrt(ax * ax + ay * ay) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(x, y, ax, ay, bx, by) {
  const pax = x - ax;
  const pay = y - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = clamp((pax * bax + pay * bay) / (bax * bax + bay * bay));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

function sample(x, y) {
  let r = 0;
  let g = 0;
  let b = 0;
  let a = 0;

  function over(cr, cg, cb, ca) {
    ca = clamp(ca);
    if (ca <= 0) return;
    const next = ca + a * (1 - ca);
    if (next <= 0) return;
    r = (cr * ca + r * a * (1 - ca)) / next;
    g = (cg * ca + g * a * (1 - ca)) / next;
    b = (cb * ca + b * a * (1 - ca)) / next;
    a = next;
  }

  const bg = sdRoundRect(x, y, 0.5, 0.5, 0.47, 0.47, 0.22);
  const t = clamp(x * 0.55 + y * 0.6);
  over(
    Math.round(9 + 19 * t),
    Math.round(14 + 27 * t),
    Math.round(20 + 34 * t),
    clamp(0.5 - bg / AA)
  );

  const leftPanel = sdRoundRect(x, y, 0.225, 0.5, 0.066, 0.235, 0.035);
  over(29, 155, 240, clamp(0.5 - leftPanel / AA) * 0.30);

  const rightPanel = sdRoundRect(x, y, 0.775, 0.5, 0.066, 0.235, 0.035);
  over(29, 155, 240, clamp(0.5 - rightPanel / AA) * 0.30);

  const center = sdRoundRect(x, y, 0.5, 0.5, 0.105, 0.34, 0.04);
  over(231, 233, 234, clamp(0.5 - center / AA));

  const stroke = 0.014;
  const leftChevron = Math.min(
    sdSegment(x, y, 0.195, 0.43, 0.265, 0.5),
    sdSegment(x, y, 0.265, 0.5, 0.195, 0.57)
  );
  over(29, 155, 240, clamp(0.5 - (leftChevron - stroke) / AA));

  const rightChevron = Math.min(
    sdSegment(x, y, 0.805, 0.43, 0.735, 0.5),
    sdSegment(x, y, 0.735, 0.5, 0.805, 0.57)
  );
  over(29, 155, 240, clamp(0.5 - (rightChevron - stroke) / AA));

  return {
    r: Math.round(r),
    g: Math.round(g),
    b: Math.round(b),
    a: Math.round(a * 255)
  };
}

function render(size) {
  const buf = Buffer.alloc(size * size * 4);
  const inv = 1 / (SS * SS);

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = (px + (sx + 0.5) / SS) / size;
          const y = (py + (sy + 0.5) / SS) / size;
          const s = sample(x, y);
          r += s.r * s.a;
          g += s.g * s.a;
          b += s.b * s.a;
          a += s.a;
        }
      }
      const i = (py * size + px) * 4;
      if (a > 0) {
        buf[i] = Math.round(r / a);
        buf[i + 1] = Math.round(g / a);
        buf[i + 2] = Math.round(b / a);
        buf[i + 3] = Math.round(a * inv);
      }
    }
  }

  return buf;
}

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

function encodePNG(rgba, size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride);
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

const outDir = path.join(__dirname, '..', 'images');
fs.mkdirSync(outDir, { recursive: true });

for (const size of SIZES) {
  const png = encodePNG(render(size), size);
  const file = path.join(outDir, `icon-${size}.png`);
  fs.writeFileSync(file, png);
  console.log(`  ${file}  ${png.length} bytes`);
}

console.log('Iconos generados.');
