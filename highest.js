
const marks = [78, 92, 35, 88, 40, 67];

   // 1. filter() marks ≥ 40 (pass marks)
    //2. map() to add 5 grace marks to each student
    //3. reduce() to find highest mark
    //4. find() first mark below 40
    //5. findIndex() of mark 92

let result1=marks.filter(Element=>Element>40)
console.log(result1)

let result2=marks.map(Element=>Element+5)
console.log(result2)

let result4=marks.find(Element=>Element<40)
console.log(result4)

let result5=marks.findIndex(Element=>Element===92)
console.log(result5)

