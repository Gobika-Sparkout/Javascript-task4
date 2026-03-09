//try: try will run the code that might cause an error
try{
    console.log("Start");
    y = 5;
    let x = y + 10;
    console.log("End");
}catch{
    console.log("Error happened");
}

//catch: if an error occurs in try block that will stop immediately and catch will run.
try{
    var x = z + 10;
    console.log("print X");
}catch{
    setTimeout(() =>{
        console.log("Error happened"),1000
    })
}

//finally: is optional, always run after try and catch whether an error happens or not.
try{
    console.log("try block running");
}
catch{
    setTimeout(() =>{
         console.log("Error occured"),2000
    });
}
finally{
    setTimeout(() =>{
          console.log("Finally always run"),2000
    });
}

//throw new error: it create an error obj and stop the try block.
try{
    throw new Error("create an error obj");
}catch(err){
    setTimeout(() =>{
        console.log(err.message),3000
    });
}