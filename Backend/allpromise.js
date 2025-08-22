const fs = require('fs').promises;

Promise.all ([
    fs.readFile('file1.txt','utf8'),
    fs.readFile('file2.txt','utf8')


])

.then(([data1 , data2])=>{
    console.log('File1: ', data1);
    console.log('File2: ', data2);
})
.catch(err => console.log('Error: ' , err.message));