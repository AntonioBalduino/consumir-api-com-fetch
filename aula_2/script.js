const url = "https://jsonplaceholder.typicode.com/posts";

async function consumirAPI() {
    const resp = await fetch(url);

    if(resp.ok){
        const data = await resp.json();
        console.log(data);
    }

}

consumirAPI();