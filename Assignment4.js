/*1.Prime Number
Problem Statement:
Write a JavaScript program to check whether a given number is prime or not using a loop.        */
console.log("-----1.Print Prime Number-----")
let num3=100, dev=0;
for (let i=1;i<=num3;i++){    
if(num3%i == 0)
    {
        dev++
    }
}
    if (dev == 2)
        {
        console.log(`${num3} is a Prime Number`)
    }else
    {
        console.log(`${num3} is not a Prime Number`)
    }

/* 2.Print Even Numbers
Problem Statement:
Write a JavaScript program to print all even numbers between 1 and 50 using a loop.     */    
console.log("-----2.Print Even Numbers between 1 and 50-----");
let val=0;
for(let i=1; i<=50; i++)
{
 val=i%2   
if(val===0)
    console.log(i)
}
/*
3.Multiplication Table
Problem Statement:
Write a JavaScript program that accepts a number and prints its multiplication table from 1 to 10.              */
console.log("-----3.Multiplication Table-----")
let num=13, mul=0
for(let i=1;i<=10;i++)
{
    mul=num*i;
    console.log(num,"*", i ,"=",mul)
}

/*4.Factorial Number
Problem Statement:
Write a JavaScript program to calculate the factorial of a given positive integer using a loop.         */
console.log("-----4.Factorial Number-----")
let int=6, fact=1;
for(let i=1; i<=int; i++)
{
    fact=fact*i;
}
console.log(`factorial of ${int} is ${fact}`)

/*5.Count Digits
Problem Statement:
Write a JavaScript program to count the total number of digits present in a given number using a loop.      */
console.log("-----5.Count Digits-----")
let givenNum=123456789, rem=0, count=0;
while(givenNum>0)
    {
        rem=givenNum%10
        givenNum=Math.floor(givenNum/10)
        count++
    }
console.log("Count of the total number digits prresent in the given number is:",count)

/* 6.Stop the Loop at a Specific Number
Problem Statement:
Write a JavaScript program to print numbers from 1 to 20. Use the break statement to terminate the loop when the number reaches 10. */

console.log("-----6.Stop the Loop at a Specific Number(Print from 1 to 20, but stops at reaches 10-----")
for (let i=1; i<=20; i++)
{
    if(i>=11)
    {
        break;
    } else
        {
    console.log(i);
        }
}

/*7.Skip Even Numbers
Problem Statement:
Write a JavaScript program to print numbers from 1 to 20, but skip all even numbers using the continue statement.       */
console.log("7.Skip Even Numbers: print numbers from 1 to 20, but skip all even numbers using the continue statement. ")
for (let i=1; i<=20; i++)
{
    if (i%2==0)
    {
        continue
    }else
    {
        console.log(i);
    }
}

/*8.Print a 5 × 5 Star Pattern
Problem Statement:
Write a JavaScript program using nested loops to print a square containing 5 rows and 5 columns of stars.
*****
*****
*****
*****
*****               */
console.log("-----Print a 5 × 5 Star Pattern-----")
for (let i=1; i<=5; i++)
{
    let row=""
    for(let j=1; j<=5; j++)
    {
        row=row+"*"
    } console.log(row)
}

/*9.Decreasing Star Pattern
Problem Statement:
Write a JavaScript program using nested loops to print the following pattern:

*****
****
***
**
*                           */
console.log("-----9.Decreasing Star Pattern-----")
for (let i=5; i>=1; i--)
{
    let row=""
    for(let j=1; j<=i; j++)
    {
        row=row+"*"
    }console.log(row);
}

