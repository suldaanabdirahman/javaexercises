function fetchUserData()
{return new Promise((resolve,reject)=>{
    setTimeout(()=> {
        const success= true;
        if(success){ resolve({id:2, name:"suldaan"})}
        else{reject("failled to fetch iser data")}
    },2000);
})}

// fetchUserData()
// .then((data)=> console.log("user data", data))
// .catch((error)=>console.log(error));

//  async/await

async function displayUserData(){
    try{
        const user= await fetchUserData();
        console.log(user)
    }
    catch(error){console.log(error)}

    }

displayUserData()