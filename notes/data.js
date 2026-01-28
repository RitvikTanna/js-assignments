//create date 
let d1=new Date()// date is stored in memory as timestamp
console.log("d1 is",d1)
let d2=new Date(2000,1,1)
console.log(d2)
console.log(Date.now())
console.log(d1.toString())
let date4=new Date('2025-03-18')
console.log(date4)
let date5=new Date(2022,0)// default date is 1st o fthe month
let date6=new Date(2022,0,0)//last day of previous month 
//if you want some specific details then we can use get() example: getMinutes(),getMonth() ETC
getFullYear()
getMonth()
getDay()
getHours()
getMinutes()
getSeconds()
getMilliSeconds()

setFullYear(year)
setMonth(month)
setDate(dayofMonth)
// difference 
let date1=new Date(2022,0,1)
let date2=new Date(2024,0,1)

if(date1>date2){
    [date1,date2]=[date2,date1]
}

//find years
let years=date2.getFullYear()-date1.getFullYear()
let months=date2.getMonth()-date1.getMonth()
let days=date2.getDate()-date1.getDate()

if(months<0){
    years--;
    months=months+12
}

if