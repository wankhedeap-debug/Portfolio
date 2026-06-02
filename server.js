const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// Mapping of file extensions to standard web MIME types
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // Log incoming network signals
    console.log(`[UPLINK SIGNAL] ${req.method} request received for: ${req.url}`);
    
    // Normalize file paths. Defaults to index.html for root path
    let filePath = req.url === '/' 
        ? path.join(__dirname, 'index.html') 
        : path.join(__dirname, req.url.split('?')[0]); // Strip query strings
        
    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';
    
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // File not found - serve index.html for smooth single page routing
                fs.readFile(path.join(__dirname, 'index.html'), (err, indexContent) => {
                    if (err) {
                        res.writeHead(500, { 'Content-Type': 'text/plain' });
                        res.end('CRITICAL SYSTEM ERROR: Unable to load base index.html');
                    } else {
                        res.writeHead(200, { 'Content-Type': 'text/html' });
                        res.end(indexContent, 'utf-8');
                    }
                });
            } else {
                // Server error (e.g., read permission lock)
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end(`TACTICAL EXCEPTION RECEIVED: ${error.code}`);
            }
        } else {
            // Success response
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log('\n==================================================');
    console.log('   ADITYAFLIX SECURE NODE.JS SERVER V1.0         ');
    console.log('==================================================');
    console.log(`[STATUS] Tactical server established successfully!`);
    console.log(`[LINK]   Browse portfolio at: http://localhost:${PORT}/`);
    console.log('[PROMPT] Press Ctrl+C in terminal to terminate transmission.');
    console.log('==================================================\n');
});
