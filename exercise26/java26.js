function nonBlockingData(callback){
    alert("non blocking data");
    setTimeout(()=> {console.log("after 2 second");},2000)
    
}

console.log("here is starting point")
nonBlockingData();
console.log("show us immediately");
