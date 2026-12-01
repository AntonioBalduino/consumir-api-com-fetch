const url = "http://dummyjson.com/products";

async function chamarAPI() {
    const resp = await fetch(url);

    if(resp.status === 200){
        const data = await resp.json();
        console.log(data);
    }
    
}

chamarAPI();