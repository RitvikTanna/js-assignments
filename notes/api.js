//make api req
//fetch('https://jsonplaceholder.typicode.com/posts')
//.then(res=>res.json())
//.then(data=>console.log("data is ",data))
//.catch(err=>console.log("err is",err))

//modern syntax to consume promise

async function getData(){

    let res=await fetch('https://jsonplaceholder.typicode.com/posts')

    let data=await res.json();
    console.log("data is ",data)
}

getData();