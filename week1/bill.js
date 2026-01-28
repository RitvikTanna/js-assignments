let totalAmount=0;
function billAmount(totalAmount,discount,gst){
    totalAmount+=500
    totalAmount+=1200
    totalAmount-=discount
    totalAmount=totalAmount*gst/100
    return totalAmount
    
}
let result=billAmount(totalAmount,20,18)
console.log(result)
