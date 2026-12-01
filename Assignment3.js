/*  Problem 1 — UI Price and Quantity
A product page returns the following values as strings:
let price = "500";
let quantity = "3";
Calculate the total price.

Expected Output:
1500        */
console.log("Problem 1 - UI price and Quanity")
let price="500";
let quantity="3";
let totalPrice=price*quantity
console.log("the total price is: "+totalPrice); //1500
console.log(typeof totalPrice); //number

/*  Problem 2 — UI Price + Tax
The UI returns:
let price = "1000";
let tax = "200";
Calculate the final price.

Expected Output:
1200        */
console.log("Problem 2 — UI Price + Tax")
let P="1000";
let tax="200";
let P1=Number(P);
let T1=Number(tax);
console.log("the final price: "+(P1+T1)); //1200

/*  Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual + expected);     */
console.log("Problem 3 — Understand + Coercion");
let actual = "100";
let expected = 20;
console.log(actual + expected); //10020

/*  Problem 4 — Understand - Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual - expected);     */
console.log("Problem 4 — Understand - Coercion");
let Actual = "100";
let Expected = 20;
console.log(Actual - Expected);  //80

/*  Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
let actualPrice = "100";
let expectedPrice = 100;
Check the result of:
console.log(actualPrice == expectedPrice);
console.log(actualPrice === expectedPrice);     */
console.log("Problem 5 — UI Value and Assertion");
let actualPrice = "100";
let expectedPrice = 100;
console.log(actualPrice == expectedPrice);  //true because of loose equality
console.log(actualPrice === expectedPrice);     //false because of strict equality

/*  Problem 6 — Fix the Assertion
The following automation code is failing:
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice); */
console.log("Problem 6 — Fix the Assertion");
let ActualPrice = "500";
let ExpectedPrice = 500;
console.log(ActualPrice === ExpectedPrice);     //false because of strict equality
console.log(ActualPrice == ExpectedPrice);      //true , modified the code to loose equality to get true

/* Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:
let timeout = "30000";
Convert it into a number and print:
The value
Its data type

Expected Output:
30000
number  */

console.log("Problem 7 — Environment Variable");
let timeout="30000";
let TM=Number(timeout);
console.log(TM);    //30000
console.log(typeof timeout);    //string
console.log(typeof TM); //number

/*  Problem 8 — Order ID
An API returns:
let orderId = 12345;
Convert the order ID into a string and create:
ORDER-12345     */
console.log("Problem 8 — Order ID");
let orderId=12345;
let OI=String(orderId);
console.log("ORDER-"+OI);   //ODER-12345
console.log(typeof orderId);    //number
console.log(typeof OI)      //string

/*  Problem 9 — Boolean API Value
An API returns:
let status = "true";
Convert this value into an actual Boolean.

Expected Output:
true
boolean */
console.log("Problem 9 — Boolean API Value");
let Status="true";
let ST=Boolean(Status);
console.log(ST);  //true
console.log(typeof Status)  //string
console.log(typeof ST); //boolean

/* Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:
let quantity = "5";
The expected quantity is:
let expectedQuantity = 5;   */
console.log("Problem 10 — Input Field Value");
let Quantity = "5";
let expectedQuantity = Number(Quantity);
console.log("The expected quantity is: "+expectedQuantity); //5
console.log(typeof Quantity);    //string  
console.log(typeof expectedQuantity);   //number

/*Problem 11 — Calculate Cart Total
An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
Calculate:
(price × quantity) - discount

Expected Output:    1498        */
console.log("Problem 11 — Calculate Cart Total");
let Price = "799";
let Quantity1 = "2";
let discount = "100";
console.log("Total Bill -",(Price*Quantity1)-discount);        //Total Bill - 1498

/*  Assignment1: 
Problem: Write a JavaScript program to check whether a number is even or odd.    */
let x=57831429;
if(x%2===0)
{
    console.log(`${x} is Even number`);
}else
    console.log(`${x} is Odd number`);

    /*  Assignment2: 
Problem: Print the day of the week based on number (1–7). 
What you will use here? If-else or switch case?        */
console.log("Print the day of the week based on number (1–7) by using switch case");
let Day="3";
switch (Day) {
case "1":
console.log(`$Day ${Day} of the week is Sunday`);
break;
case "2":
console.log(`Day ${Day} of the week is Monday`);
break;
case "3":
console.log(`Day ${Day} of the week is Tuesday`);
break;
case "4":
console.log(`Day ${Day} of the week is Wednesday`);
break;
case "5":
console.log(`Day ${Day} of the week is Thursday`);
break;
case "6":
console.log(`Day ${Day} of the week is Friday`);
break;
case "7":
console.log(`Day ${Day} of the week is  Saturday`);
break; 
default:
console.log(`Invalid day ${Day} in the week`)
break;
}

console.log("Print the day of the week based on number (1–7) by using if-else case");
let weekDay=6;
if (weekDay===1)
{
console.log(`Day ${Day} of the week is Sunday`);
}else if(weekDay===2)
{
    console.log(`Day ${weekDay} of the week is Monday`);
}else if(weekDay===3)
{
    console.log(`Day ${weekDay} of the week is Tuesday`);
}else if(weekDay===4)
{
    console.log(`Day ${weekDay} of the week is Wednesday`);
}else if(weekDay===5)
{
    console.log(`Day ${weekDay} of the week is Thursday`);
}else if(weekDay===6)
{
    console.log(`Day ${weekDay} of the week is Friday`);
}else if(weekDay===7)
{
    console.log(`Day ${weekDay} of the week is Satuday`);
}else
{ console.log(`${weekDay} is Invalid Day of week`)
}

