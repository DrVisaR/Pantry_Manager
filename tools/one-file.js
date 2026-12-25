// Puts one version in a single HTML file, for a test or a sample page. The web version does not need this step.
// Use: node tools/one-file.js web-google-ai-key/index.html out.html [--sample] [--no-ai]
//   --sample  the file cannot connect to Google (for a sample page on claude.ai). The key box is off.
//   --no-ai   leaves out the AI part. The result must do the same as version 2 (web-google-sheets).
const fs = require('fs'), path = require('path');
function oneFile(src, { sample = false, ai = true } = {}) {
  const dir = path.dirname(src);
  const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
  let h = fs.readFileSync(src, 'utf8');
  if (!ai) h = h.replace(/<!-- AI part: start -->[\s\S]*?<!-- AI part: end -->\n/, '');
  h = h.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\n/, ''); // it does not allow scripts inside the page
  h = h.replace(/<link rel="stylesheet" href="([^":]+)">/g, (m, f) => '<style>\n' + read(f) + '</style>');
  if (sample) h = h.replace('<script src="../shared/config.js">', '<script>window.PANTRY_SAMPLE_ONLY=true;</script>\n<script src="../shared/config.js">');
  h = h.replace(/<script src="([^":]+)"><\/script>/g, (m, f) => { const js = read(f); if (/<\/script/i.test(js)) throw new Error('</script in ' + f); return '<script>\n' + js + '</script>'; });
  return h;
}
module.exports = { oneFile };
if (require.main === module) {
  const a = process.argv.slice(2), files = a.filter(x => !x.startsWith('--'));
  if (files.length !== 2) { console.error('Use: node tools/one-file.js <version>/index.html out.html [--sample] [--no-ai]'); process.exit(1); }
  fs.writeFileSync(files[1], oneFile(files[0], { sample: a.includes('--sample'), ai: !a.includes('--no-ai') }));
  console.log('Wrote ' + files[1]);
}
