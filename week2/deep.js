//Deep Copy (Isolation & Safety Use Case)


// Given Data:
                const order = {
                  orderId: "ORD1001",
                  customer: {
                    name: "Anita",
                    address: {
                      city: "Hyderabad",
                      pincode: 500085
                    }
                  },
                  items: [
                    { product: "Laptop", price: 70000 }
                  ]
                };
 //Task:
      //1. Create a deep copy of order
      let deepcopy=structuredClone(order)

      //2. Modify in copied object:
          //  i. customer.address.city
      deepcopy.customer.address.city="delhi"
            //ii. items[0].price
        deepcopy.items[0].price=10000;
        

            //iii. Verify original object remains unchanged
        console.log("order is " ,order);
        console.log("deepcopy is",deepcopy);