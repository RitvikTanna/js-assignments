let price=1299
function getPriceTag(price){
    if(price<500){
        return "Budget Course"
    }
    else if(price<=500 && price<=1000){
        return "Standard Course"
    }
    else{
        return "Preminum Course"
    }
}

let label=getPriceTag(1000)
console.log(label)