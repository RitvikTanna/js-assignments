
const courses = ["javascript", "react", "node", "mongodb", "express"];
   // 1. filter() courses with name length > 5
    //2. map() to convert course names to uppercase
    //3. reduce() to generate a single string:
             // "JAVASCRIPT | REACT | NODE | MONGODB | EXPRESS"

    //4. find() the course "react"
    //5. findIndex() of "node"

let result1=courses.filter(Element=>Element.length>5)
console.log(result1)

let result2=courses.map(Element=>Element.toUpperCase())
console.log(result2)

let result3=courses.find(Element=>Element==="react")
console.log(result3)

let result4=courses.findIndex(Element=>Element==="node")
console.log(result4)
