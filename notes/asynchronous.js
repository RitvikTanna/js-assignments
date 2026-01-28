// java script is a single threaded lanuage
//thread can do one task at a time
//synchronous means one by one ,
//asycnc operations in node.js is file system operations,http requests,database operations,timers,email sending,streams,crypotographic operations
//example
console.log("person1 is ordered biryani")// non blocking sync

setTimeout(()=>{
    console.log("person recevied biryani")//blocking async
},5000)

comsole.log("person is orderd curd rice")//non blocking sunc

setTimeout(()=>{ // blocking async
    console.log("person recevied curd rice")
})
//where the line is sync or async it will executed by the jb engine in a single thread then if the line is async it goes to the node/web browser apis 
//it first goes to jb engine then it goes to to the web browser/node.js apis then the event loop monitors tehn it takes the task finish in the call bacjk quue and then the event loop 


//timer functions
setTimeout(()=>{})
//uses delayed action,otp/resend countdown timer
//Interval
setInterval(()=>{
     
})
