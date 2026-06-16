const fs = require('fs');
const path = require('path');

function walk(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        if (fs.statSync(dirPath).isDirectory()) {
            walk(dirPath, callback);
        } else {
            callback(dirPath);
        }
    });
}

const targetDir = path.join(__dirname, 'src');

walk(targetDir, (filePath) => {
    if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;

    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace standalone G in ternaries or assignments:
    // e.g. `active ? G :` -> `active ? "hsl(var(--primary))" :`
    // e.g. `: G` -> `: "hsl(var(--primary))"`
    // e.g. `= G` -> `= "hsl(var(--primary))"`
    // Also, handle `stroke={active ? G : ...}`
    
    // Since we know G is only used as a color constant, we can safely replace all whole-word instances of G
    // that are NOT part of a string or already replaced.
    // However, G is also used in SVG paths (e.g. M10 10 L20 20), but those are inside string literals.
    // A safe regex replaces G when it's preceded by whitespace, =, ?, : or { and followed by whitespace, :, }, ? or ,
    let oldContent = content;
    
    content = content.replace(/([=?:{,\s])G([:}?,\s])/g, '$1"hsl(var(--primary))"$2');
    
    // Some might need a second pass if they overlap like `? G : G`
    content = content.replace(/([=?:{,\s])G([:}?,\s])/g, '$1"hsl(var(--primary))"$2');
    
    // special case for `stroke = G` which becomes `stroke = "hsl(var(--primary))"`
    content = content.replace(/stroke\s*=\s*G\b/g, 'stroke = "hsl(var(--primary))"');
    content = content.replace(/fill\s*=\s*G\b/g, 'fill = "hsl(var(--primary))"');
    
    // `query ? G : "#E5E7EB"` -> `query ? "hsl(var(--primary))" : "#E5E7EB"`
    
    if (oldContent !== content) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Updated: ' + filePath);
    }
});
