// The Product Photo Prompt Formula — make.fun entry.
// Writes one reusable fill-in prompt formula plus a filled example to
// entry.txt in the output directory. Zero dependencies, plain JS in .ts.

const fs = require("fs");
const path = require("path");

const TEXT = [
  'FORMULA: "[PRODUCT+color/material], studio e-commerce photo, [BG:#FFFFFF seamless|pastel #F2EDE6], [SURFACE:matte acrylic], [ANGLE:45° three-quarter|90° top-down], [LENS:85mm f/8 ISO100 sharp edge-to-edge], [LIGHT:large softbox 45° camera-left 5500K, white bounce right, faint top rim], [SHADOW:soft contact 15% opacity], [STYLE:minimal true-color 4:5 centered 20% margin] --no hands, props, text, glare, distortion"',
  'EXAMPLE: "matte sage ceramic mug, studio e-commerce photo, #FFFFFF seamless, matte acrylic, 45° three-quarter, 85mm f/8 ISO100, softbox 45° left 5500K, bounce right, soft contact shadow 15%, minimal true-color 4:5 centered --no hands, props, text, glare"',
].join("\n");

function validate(text) {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (chars < 1 || chars > 780) {
    throw new Error("entry.txt must be 1-780 characters, got " + chars);
  }
  if (words >= 120) {
    throw new Error("entry must stay under 120 words, got " + words);
  }
  return { chars, words };
}

function main() {
  const counts = validate(TEXT);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || path.join(__dirname, "output");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, TEXT + "\n", "utf8");
  fs.chmodSync(outFile, 0o644);
  console.log(
    "wrote " + outFile + " (" + counts.words + " words, " + counts.chars + " chars)"
  );
}

main();
