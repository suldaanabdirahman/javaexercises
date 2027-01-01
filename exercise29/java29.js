async function fetchData(){
    console.log("starting fetching data");
    // const reponse = await fetch('./data.json');
    const reponse= await fetch('https://jsonplaceholder.typicode.com/posts')
    
    const data= await reponse.json();
    console.log("data: ", data);
}

fetchData();