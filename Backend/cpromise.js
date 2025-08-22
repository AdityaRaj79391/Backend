function display (data,ms){
    return new Promise ((resolve,reject)=>{
        setTimeout (()=>{
            if(!data){
                reject(new Error('New data provided!'));
            } else {
                resolve (`Data : ${data}`);
            }
        },ms);
    });
}

display('Hello',1000)
.then(result => console.log(result))
.catch(err => console.log('Error:',err.message));