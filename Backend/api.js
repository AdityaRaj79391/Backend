let http = require("http");
http.createServer(function(req,res){
    res.setHeader("Content-Type","application/json");
    if(req.url=="/"){
        res.write("Home");
    }
    else if((req.url ="/login")){
        res.write("login");
    }
     else if((req.url ="/about")){
        res.write("about");
    }
    res.end();
}
)
.listen(8080);