const fs = require('fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inputDir)[0];
const [t, ...rows] = fs.readFileSync(inputDir + '/' + name, 'utf8').split(/\r?\n/);
const rle = (s) => s.replace(/(.)\1*/g, (run) => run.length + run[0]);

fs.writeFileSync(
  outputDir + '/' + name.replace(/\.in$/, '') + '.out',
  rows.slice(0, parseInt(t, 10)).map((s) => rle(s.trim()) + '\n').join('')
);
