const fs = require('fs');
const path = require('path');
function walk(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('export const runtime = "edge";')) {
        fs.writeFileSync(fullPath, content.replace(/export const runtime = "edge";\r?\n?/g, ''));
        console.log('Removed from ' + fullPath);
      }
    }
  });
}
walk('./src');
