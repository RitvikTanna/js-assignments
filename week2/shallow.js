//Hands-On 1: Shallow Copy (Controlled Mutation Use Case)
// Given Data:
              const user = {
                id: 101,
                name: "Ravi",
                preferences: {
                  theme: "dark",
                  language: "en"
                }
              };

//🎯 Task
  //  1. Create a shallow copy of user
  let shallowcopy={...user}


    //2. Change:
  shallowcopy.name="rahul";    //    i. name in the copied object
  shallowcopy.preferences.theme="light";    //   ii. preferences.theme in the copied object
   console.log("user is",user);
   console.log("shallow copy is",shallowcopy)//  iii .Log both original and copied objects
    //iv. Observe what changes and what doesn’t
    
