// promises consists of 3 phases
//pending(it strats with this phase)
//fulfilled
//rejected
//if you created the promise your the promise producer and if you consume the promise then your promise conusmer
//example:Ravi made promise to kiran that he will him after 10 mins

//Create promise(kiran)
let futureAvailability=true;
let promiseObj=new Promise((full,reject)=>{// the first parameter will represents fullfilled and second will be rejection
      setTimeout(()=>{
        if(futureAvailability===true){
            full("Hello friend how are you")
        }else{
            full("soryy i will call you later")
        }
       },5000) 

})

//Consume promise(ravi)
promiseObj
.then((message)=>console.log("full",message)) // when promise is fullfilled
.catch((message)=>console.log("reject",message)) // when promise is rejected

//modern way to consume promise(async & wait)
//async function consumePromise(){
   // let res=wait promiseObj;

let firstRank=true;
let pro=new Promise((ful,rej)=>{
    setTimeout(()=>{
        if(firstRank===true){
        ful("Father i have recevied first rank")
    }else{
        rej("i have not recevied ")

    }
    },2000)
})
 
pro
.then((message)=>console.log("ful",message))
.catch(())