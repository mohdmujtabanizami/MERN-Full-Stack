//Loops


while(true) // infinite loop
{
    console.log("My Name")
}


var count = 1
var n = 23

while(count <= n) 
{
    console.log("My Name")
    count++
}



var count = 1

while(count <= 10)
{
    console.log(count)
    count++
}


var n = 3

while(n >= 1)
{
    console.log(n)
    n--
}








// ===================== PRACTICE QUESTIONS (Loops) =====================
// Solve each one using a single loop (no nested loops).

// Q1.  Print "Hello World" 5 times.

for (let i = 1; i <= 5; i++) {
    console.log("Hello World");
}



// Q2.  Print all numbers from 1 to 50.

for (let i = 1; i <= 50; i++) {
    console.log(i);
}



// Q3.  Print all numbers from 20 down to 1.

for (let i = 20; i >= 1; i--) {
    console.log(i);
}



// Q4.  Print all even numbers from 1 to 30.

for (let i = 1; i <= 30; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}



// Q5.  Print all odd numbers from 1 to 25.

for (let i = 1; i <= 25; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}


// Q6.  Print the multiplication table of 7 (7 x 1 = 7 ... 7 x 10 = 70).

for (let i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}


// Q7.  Find the sum of all numbers from 1 to 100.

let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}


// Q8.  Find the sum of all even numbers from 1 to 50.

let evenSum = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        evenSum += i;
    }
}


// Q9.  Find the factorial of a number n (e.g. n = 5 -> 120).
let factorial = 1;
for (let i = 1; i <= 5; i++) {
    factorial *= i;
}



// Q10. Print the squares of numbers from 1 to 10 (1, 4, 9, 16 ...).

for (let i = 1; i <= 10; i++) {
    console.log(i * i);
}


// Q11. Count how many numbers between 1 and 100 are divisible by 3.

let countDivBy3 = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0) {
        countDivBy3++;
    }
}
console.log(countDivBy3);


// Q12. Print all numbers between 1 and 100 that are divisible by both 3 and 5.

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(i);
    }
}