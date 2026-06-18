const fs = require('fs');

// CSS Minify
let css = fs.readFileSync('source-private/style.css', 'utf8');
css = css.replace(/\/\*[\s\S]*?\*\//g, ''); // Remove comments
css = css.replace(/\s+/g, ' '); // Remove multiple spaces and newlines
css = css.replace(/\s*([\{\}\:\;\,])\s*/g, '$1'); // Remove spaces around syntax
fs.writeFileSync('public-deploy/style.min.css', css.trim());

// JS Minify
let js = fs.readFileSync('source-private/script.js', 'utf8');
js = js.replace(/\/\/.*/g, ''); // Remove single line comments
js = js.replace(/\/\*[\s\S]*?\*\//g, ''); // Remove multi line comments
js = js.replace(/console\.log\(.*?\);?/g, ''); // Remove console logs
js = js.replace(/\n\s+/g, ' '); // Remove indentation
js = js.replace(/\n/g, ' '); // Newlines to spaces
js = js.replace(/\s{2,}/g, ' '); // Multiple spaces to single space
fs.writeFileSync('public-deploy/script.min.js', js.trim());

// HTML Modify
let html = fs.readFileSync('source-private/index.html', 'utf8');
html = html.replace('href="style.css"', 'href="style.min.css"');
html = html.replace('src="script.js"', 'src="script.min.js"');
fs.writeFileSync('public-deploy/index.html', html);

console.log("Minification complete.");
