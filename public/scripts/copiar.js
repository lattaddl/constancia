// Copia web/ a dist/, que es la carpeta que se publica
const fs = require('fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('web', 'dist', { recursive: true });
