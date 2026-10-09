const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, '..');

const replacements = [
  { search: /99/g, replace: '99' },
  { search: /₹99/g, replace: '₹99' }
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (['node_modules', '.git', '.next', 'scratch'].includes(file)) continue;
      processDirectory(fullPath);
    } else {
      if (fullPath.match(/\.(tsx|ts|js|jsx|mjs|md|json)$/)) {
        let content = fs.readFileSync(fullPath, 'utf8');
        let modified = false;

        for (const { search, replace } of replacements) {
          if (content.match(search)) {
            content = content.replace(search, replace);
            modified = true;
          }
        }

        if (modified) {
          fs.writeFileSync(fullPath, content, 'utf8');
          console.log(`Updated: ${fullPath}`);
        }
      }
    }
  }
}

processDirectory(path.join(directoryPath, 'src'));
processDirectory(path.join(directoryPath, 'scripts'));
const readmePath = path.join(directoryPath, 'README.md');
if (fs.existsSync(readmePath)) {
    let content = fs.readFileSync(readmePath, 'utf8');
    let modified = false;
    for (const { search, replace } of replacements) {
      if (content.match(search)) {
        content = content.replace(search, replace);
        modified = true;
      }
    }
    if (modified) {
      fs.writeFileSync(readmePath, content, 'utf8');
      console.log(`Updated: ${readmePath}`);
    }
}
console.log('Price replacement complete.');
