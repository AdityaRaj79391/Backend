
let http = require("http");
const data = require("./export");
http.createServer(function (req,res)  {
    res.setHeader("Content-Type","application/json");
    res.write(JSON.stringify(data));
    res.end();
})
.listen(8080);