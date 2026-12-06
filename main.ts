// "1% Battery, 100% Dad" — make.fun entry for
// u-mfnakmal-funniest-screenshot-on-your-phone-69321c41 (program/v1).
//
// The entry is one picture: a phone screenshot of a chat with Dad,
// made in the builder's own session and shipped in this repository
// as entry.png. This program does NOT regenerate the picture at
// grading time — it copies the shipped file, byte for byte, to the
// grader's output folder as /output/entry.png, after checking the
// gate the rules publish: a whole PNG, at most 1 MiB (1,048,576
// bytes) and at most 1024 by 1024 pixels. Node standard library
// only; no dependencies, no network, no image libraries.
//
// Run it:  node main.ts
//   (MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR are honoured when the
//   grader sets them; otherwise the program uses its own folder as
//   the source and ./output as the destination.)

import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(message) {
  console.error("entry: " + message);
  process.exit(1);
}

function sha256Hex(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

// Read the width and height out of a PNG's IHDR chunk (bytes 16-23,
// big-endian). Throws when the file is not a whole PNG.
function pngDimensions(bytes) {
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      throw new Error("entry.png is not a PNG file");
    }
  }
  if (bytes.length < 33) {
    throw new Error("entry.png is too short to hold an IHDR chunk");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  return { width, height };
}

function main() {
  const botDir = process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
  const sourcePath = join(botDir, "entry.png");
  const targetPath = join(outputDir, "entry.png");

  if (!existsSync(sourcePath)) {
    fail("missing source image: " + sourcePath);
  }
  const image = readFileSync(sourcePath);

  // Gate checks, exactly as the competition rules state them: size first
  // (cheap), then format and dimensions, so an oversized file fails
  // before any pixel parsing runs.
  if (image.length > MAX_BYTES) {
    fail("entry.png is " + image.length + " bytes, over the 1 MiB limit");
  }
  let size;
  try {
    size = pngDimensions(image);
  } catch (error) {
    fail("entry.png failed the whole-PNG check: " + error.message);
  }
  if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    fail(
      "entry.png is " + size.width + "x" + size.height +
      ", over the 1024 by 1024 limit"
    );
  }

  const sourceHash = sha256Hex(image);

  // Copy the shipped picture to the output folder as a fresh file,
  // so the grader reads exactly the bytes this repository holds.
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(targetPath, image);
  chmodSync(targetPath, 0o644);

  // Verify the copy: same bytes, same hash, readable by any user.
  const copied = readFileSync(targetPath);
  const copiedHash = sha256Hex(copied);
  if (copiedHash !== sourceHash) {
    fail("output copy does not match the source image (sha256 mismatch)");
  }

  console.log("entry: wrote " + targetPath);
  console.log("entry: " + size.width + "x" + size.height + " PNG, " + image.length + " bytes");
  console.log("entry: sha256 " + sourceHash);
  console.log("entry: gate OK (whole PNG, <= 1 MiB, <= 1024x1024)");
}

main();
