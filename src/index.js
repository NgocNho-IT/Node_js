// const {logger, abc} = require('./modules/logger.js');
// // logger('Hello mọi người');
// // abc();
// logger(__filename)
// logger(__dirname)

//Path module
// const path = require('path');
// console.log('Current file path:', __filename);
// console.log('Directory name:', path.dirname(__filename));
// console.log('Base name:', path.basename(__filename));
// console.log('File extension:', path.extname(__filename));
// console.log('Parsed path:', path.parse(__filename));
// console.log('Joined path:', path.join(__dirname, 'subdir', 'file.txt'));


// OS module
// const os = require('os');
// console.log('Operating System Info');
// console.log('Type:', os.type());
// console.log('Platform:', os.platform());
// console.log('Architecture:', os.arch());
// console.log('Total Memory:', os.totalmem());
// console.log('Free Memory:', os.freemem());




// *File System module
// const fs = require('fs')
// fs.writeFileSync('./example.txt', 'Hello, World!')
// console.log('File create successfully.')

// const data = fs.readFileSync('./example.txt', 'utf-8');
// console.log(data);

// fs.appendFileSync('./example.txt', '\nAppended text.');
// console.log('Text appended successfully');

// fs.unlinkSync('./example.txt');
// console.log('File deleted successfully');





// Asynchronously create a file
// 1. Lệnh ghi file (Asynchronously create a file)
// fs.writeFile('./example.txt', 'Hello, Async World!', (err) => {
//     if (err) {
//         console.error('Error creating file:', err);
//         return;
//     }
//     console.log('File created successfully.');
// });

// 2. Lệnh đọc file (Asynchronously read the file)
// fs.readFile('example.txt', 'utf8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log('File contents:', data);
// });

// // 3. Lệnh thêm nội dung vào file (Asynchronously append to a file)
// fs.appendFile('example.txt', '\nAhihihihi', (err) => {
//     if (err) {
//         console.error('Error appending to file:', err);
//         return;
//     }
//     console.log('Successfully appended to file.');
// });

// 4. Lệnh xóa file (Asynchronously delete a file)
// fs.unlink('example.txt', (err) => {
//     if (err) {
//         console.error('Error deleting file:', err);
//         return;
//     }
//     console.log('File deleted successfully.');
// });





// Event Module
// const { eventEmitter } = require('./modules/event');
// require('./modules/listener1');
// require('./modules/listener2');

// // Emit the 'greet' event with two names
// eventEmitter.emit('greet', 'Alice', 'Bob');



// HTTP Module
const { writeFile } = require('fs');
const http = require('http');
const os = require('os');
const {logger} = require('./modules/logger');

const hostname = os.hostname();
const port = 3000;

const information = {
    OSType: os.type(),
    OSPlatform: os.platform(),
    OSArch: os.arch(),
    RAM: os.totalmem(),
    UsedRAM: os.totalmem() - os.freemem(),
    CPU: os.cpus()
}

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(information, null, 2));
    logger(`Server accessed from ${hostname}`);
});

writeFile('osInfo.json', JSON.stringify(information, null, 2), (err) => {
    if (err) {
        logger('Error writing OS information to file.');
        throw err;
    }
    logger('OS information saved to osInfo.json');
});

server.listen(port, () => {
    logger(`Server running at http://${hostname}:${port}/`);
});