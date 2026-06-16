const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
    });
}

const targetDir = path.join(__dirname, 'src');

walk(targetDir, (filePath) => {
    if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;

    let content = fs.readFileSync(filePath, 'utf8');
    
    // Skip if G is not used or defined
    if (!content.includes('const G =')) return;

    // Remove the const G definition
    content = content.replace(/const G = ".*?";(?:\s*\/\/[^\n]*)?\n?/g, '');

    // Replace template literals with opacity
    content = content.replace(/\$\{G\}1A/g, 'hsl(var(--primary) / 0.1)');
    content = content.replace(/\$\{G\}15/g, 'hsl(var(--primary) / 0.08)');
    content = content.replace(/\$\{G\}30/g, 'hsl(var(--primary) / 0.18)');
    content = content.replace(/\$\{G\}50/g, 'hsl(var(--primary) / 0.3)');
    content = content.replace(/\$\{G\}08/g, 'hsl(var(--primary) / 0.03)');
    content = content.replace(/\$\{G\}20/g, 'hsl(var(--primary) / 0.12)');

    // Replace raw ${G}
    content = content.replace(/\$\{G\}/g, 'hsl(var(--primary))');

    // Replace G used as a variable in objects/styles
    content = content.replace(/\bcolor:\s*G\b/g, 'color: "hsl(var(--primary))"');
    content = content.replace(/\bbackground:\s*G\b/g, 'background: "hsl(var(--primary))"');
    content = content.replace(/\bfill=\{G\}\b/g, 'fill="hsl(var(--primary))"');
    content = content.replace(/\bstroke=\{G\}\b/g, 'stroke="hsl(var(--primary))"');
    
    // Replace G in arrays or other assignments (e.g. iconBg || G)
    content = content.replace(/iconColor\s*\|\|\s*G\b/g, 'iconColor || "hsl(var(--primary))"');
    content = content.replace(/bg:\s*G\b/g, 'bg: "hsl(var(--primary))"');
    content = content.replace(/fg:\s*G\b/g, 'fg: "hsl(var(--primary))"');
    
    // Replace G as an argument (e.g. style={{ color: G }})
    content = content.replace(/\{\{\s*color:\s*G\s*\}\}/g, '{{ color: "hsl(var(--primary))" }}');
    content = content.replace(/\{\{\s*background:\s*G\s*\}\}/g, '{{ background: "hsl(var(--primary))" }}');

    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated: ' + filePath);
});

console.log("Refactoring complete.");
