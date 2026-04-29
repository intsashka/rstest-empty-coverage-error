const fs = require('fs');

const originalMkdirSync = fs.mkdirSync;
const originalRmdirSync = fs.rmdirSync;
const originalRmSync = fs.rmSync;
const originalRm = fs.rm;

fs.mkdirSync = function(...args) {
    console.log('[VIEW] fs.mkdirSync:', ...args);
    console.trace();
    return originalMkdirSync.apply(this, args);
};

fs.rmdirSync = function(...args) {
    console.log('[VIEW] fs.rmdirSync:', ...args);
    console.trace();
    return originalRmdirSync.apply(this, args);
};

fs.rmSync = function(...args) {
    console.log('[VIEW] fs.rmSync:', ...args);
    console.trace()
    return originalRmSync.apply(this, args);
}

fs.rm = function(...args) {
    console.log('[VIEW] fs.rm:', ...args);
    console.trace()
    return originalRm.apply(this, args);
}