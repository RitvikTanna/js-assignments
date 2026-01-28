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

if(days<0){
    months--;
    //get no of days of previous months 
}