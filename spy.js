const fs = require('fs');

const originalMkdirSync = fs.mkdirSync;
const originalRmdirSync = fs.rmdirSync;

fs.mkdirSync = function(...args) {
    const err = new Error();
    console.log('[VIEW] fs.mkdirSync:', args[0]);
    return originalMkdirSync.apply(this, args);
};

fs.rmdirSync = function(...args) {
    const err = new Error();
    console.log('[VIEW] fs.rmdirSync:', args[0]);
    return originalRmdirSync.apply(this, args);
};
