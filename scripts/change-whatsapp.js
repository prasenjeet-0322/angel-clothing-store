const fs = require('fs');
const path = require('path');

const targetNumber = '918005569950';
const targetMessage = "hey what's the pric eof this webiste ?";

const filesToUpdate = [
  'src/components/layout/Navbar.tsx',
  'src/components/layout/Footer.tsx',
  'src/components/layout/MobileBottomNav.tsx',
  'src/components/home/HeroSection.tsx',
  'src/components/common/FloatingWhatsApp.tsx',
  'src/app/product/[slug]/ProductDetailView.tsx',
  'src/app/page.tsx',
];

const basePath = path.join(__dirname, '..');

filesToUpdate.forEach(file => {
  const fullPath = path.join(basePath, file);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    let modified = false;

    const regex1 = /`https:\/\/wa\.me\/\$\{.*?\}\?text=\$\{encodeURIComponent\([\s\S]*?\)\}`/g;
    if (content.match(regex1)) {
        content = content.replace(regex1, `\`https://wa.me/${targetNumber}?text=\${encodeURIComponent("${targetMessage}")}\``);
        modified = true;
    }

    const regex2 = /const message = `Hi \$\{settings\.store_name\},[\s\S]*?sizes to proceed\.`;/g;
    if (content.match(regex2)) {
        content = content.replace(regex2, `const message = "${targetMessage}";`);
        modified = true;
    }
    
    const regex3 = /const whatsappUrl = `https:\/\/wa\.me\/\$\{cleanNumber\}\?text=\$\{encodedMessage\}`;/g;
    if (content.match(regex3)) {
        content = content.replace(regex3, `const whatsappUrl = \`https://wa.me/${targetNumber}?text=\${encodedMessage}\`;`);
        modified = true;
    }

    if (modified) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Updated', file);
    }
  }
});
