// Puts one version in a single HTML file that a person can open from the desktop. The web version does not need this step.
// Use: node tools/one-file.js web-google-ai-key/index.html out.html [--no-ai]
//   --no-ai   leaves out the AI part.
// The file keeps the connection lock of the page. The lock lists the hash of each script, so the browser runs only these scripts.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
function oneFile(src, { ai = true } = {}) {
  const dir = path.dirname(src), hashes = [];
  const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
  let h = fs.readFileSync(src, 'utf8');
  if (!ai) h = h.replace(/<!-- AI part: start -->[\s\S]*?<!-- AI part: end -->\n/, '');
  h = h.replace(/<link rel="stylesheet" href="([^":]+)">/g, (m, f) => '<style>\n' + read(f) + '</style>');
  h = h.replace(/<script src="([^":]+)"><\/script>/g, (m, f) => {
    const js = '\n' + read(f); if (/<\/script/i.test(js)) throw new Error('</script in ' + f);
    hashes.push("'sha256-" + crypto.createHash('sha256').update(js).digest('base64') + "'"); return '<script>' + js + '</script>';
  });
  return h.replace("script-src 'self'", 'script-src ' + hashes.join(' '));
}
module.exports = { oneFile };
if (require.main === module) {
  const a = process.argv.slice(2), files = a.filter(x => !x.startsWith('--'));
  if (files.length !== 2) { console.error('Use: node tools/one-file.js <version>/index.html out.html [--no-ai]'); process.exit(1); }
  fs.writeFileSync(files[1], oneFile(files[0], { ai: !a.includes('--no-ai') }));
  console.log('Wrote ' + files[1]);
}
