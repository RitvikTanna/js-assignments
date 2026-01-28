//Date Creation & Extraction (Beginner)

//Tasks:
       //1. Create a Date object for current date & time.
       let dateObj=new Date()


      // 2. Extract and display:
        console.log(dateObj.getfullYear() )  //* Year
        console.log(  dateObj.getMonth()+1)   //* Month (human readable)
        console.log(dateObj.getDate())         //  * Date
        console.log(dateObj.getDay())         // * Day of week
        console.log(dateObj.getHours()) 
        console.log(dateObj.getMinutes())      //    * Hours, minutes, seconds
        console.log(dateObj.getSeconds())

     // 3. Display the date in this format:
           let dd='${dateObj.getDate()}-{dateObj.getMonth()+1} -{dateObj.getfullyear()}  '   //  DD-MM-YYYY HH:mm:ss