
let http = require('http');
let abc = require('./function');
http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  let result1 = abc.add(3,5);
  res.end(result1.toString());
}).listen(8080);

              

