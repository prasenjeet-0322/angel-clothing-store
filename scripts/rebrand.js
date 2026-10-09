const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, '..');

const replacements = [
  { search: /Demo Fashion Store/g, replace: 'Demo Fashion Store' },
  { search: /DEMO FASHION STORE/g, replace: 'DEMO FASHION STORE' },
  { search: /DEMO/g, replace: 'DEMO' },
  { search: /Demo/g, replace: 'Demo' },
  { search: /demo_store/g, replace: 'demo_store' },
  { search: /demostore123/g, replace: 'demostore123' },
  { search: /demo-fashion-store/g, replace: 'demo-fashion-store' },
  { search: /Demo Fashion Store brings you everyday elegance with our signature pure cotton collections at flat ₹99\. Good quality fabric, comfortable fit, all sizes available\./g, replace: 'Demo Fashion Store brings you everyday elegance with our signature collections. Good quality fabric, comfortable fit, all sizes available.' },
  { search: /Demo Fashion Store brings you everyday elegance with pure cotton collections at flat ₹99\. Good quality fabric, comfortable fit, all sizes available\./g, replace: 'Demo Fashion Store brings you everyday elegance with our signature collections. Good quality fabric, comfortable fit, all sizes available.' },
  { search: /At Demo Fashion Store, we believe that true elegance lies in details that cannot be rushed\. From master weavers working on antique wooden handlooms to intricate hand-embroidery done stitch by stitch, our garments celebrate the rich textile heritage of India\./g, replace: 'At Demo Fashion Store, we believe that true elegance lies in the details. We provide high-quality garments that celebrate modern fashion.' }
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
console.log('Branding replacement complete.');
