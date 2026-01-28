let student={
    rollNo:1,
    name:"ravi"
}

console.log(student.rollno)//1
console.log(student.name)//ravi
console.log(student.city?.length)
//optional chaining(?)
console.log(student.city?.length??"No city found")//nullish coalescing(??)



//optional chaining
//nullish coalescing