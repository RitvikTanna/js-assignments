let isLoggedIn= true;
let isProfileComplete=false;
function getMessage(isLoggedIn,isProfileComplete){
       if(!isLoggedIn){
    return ("Please Login")
}
 if(isLoggedIn && !isProfileComplete){
    return ("Complete your profile")
}
if(isLoggedIn && isProfileComplete){
    return ("Welcome back")

   
}
}

let message=getMessage(true,false)
console.log(message)
   