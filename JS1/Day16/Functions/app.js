// Functional Declaration

function sum(a, b)
{
    console.log(a + b)
}

// Functional Expression

//
var myFn = function (a,b)
{
    // console.log(a+b)
    return a + b;
}

var ans = myFn(3,4)
console.log(ans)



//
var myFn = function (a,b)
{
    // console.log(a+b)
    return a + b;
}
console.log(myFn(3,4))

//Aanonymous function expression

var myFn = // function (a,b)
// {
//     // console.log(a+b)
//     return a + b;
// }
console.log(myFn(3,4))



//Ecmascript 6 (2015) VS JavaScript



//Arrow Functions

var sayHi = () => {
    console.log("Hello");
}
sayHi();


//
var sum = (a, b) => {
    //console.log(a + b)
    return a+b
}


//
var greet1 = (name) => {
    console.log("Hello " + name)
    return 49
}
console.log(greet1("Alice"));


//
var greet2 = name => {
    console.log("Hello ", name)
    return 69
}
console.log(greet2("whiteman"));



//
var greet3 = name => "Hello " + name
console.log(greet3("Bob"))


//
// var multiply = (a , b) =>
// {
//     return a * b
// }
// console.log(multiply(3,5))


// 
// var mul = (a, b) =>
// {
//     console.log(a * b)
// }
// mul(6,7)


//
// var sub = (a, b) => a - b;
// console.log(sub(7,2))



//default parameter

function introduce(name = "User")
{
    console.log("Hello I am ", name)
}
introduce() // Hello I am  User
introduce("Mujtaba") // Hello I am  Mujtaba



//
function intro(name = "Guest", age = 18)
{
    console.log("Hello I am",  name + " and My age is ",  age);
}
intro(); // Hello I am Guest and My age is  18
intro("Alice", 25) // Hello I am Alice and My age is  25


//
function introd(age = 18, name = "Guest", city = "Unknown")
{
    console.log("Hello I am", name + ", My age is", age + ", and I live in", city);
}
introd(25, "Bob", "New York") //Hello I am Bob, My age is 25, and I live in New York
introd(30, "Charlie") //Hello I am Charlie, My age is 30, and I live in Unknown
introd() //Hello I am Guest, My age is 18, and I live in Unknown



//
// var div = (a,b) =>
// {
//     console.log (a/b)
// }
// div(10,2) //5


//Questions of Basics & Parameters

//1. Write a function that prints "Good Morning" and call it 3 times.

function call()
{
    console.log("Good Morning")
}

call()
call()
call()



//2. Write a function that takes a name a city and prints "I am <name> from <city>".
 function introduce(city, name) {
    console.log("I am ",  name + " from ",  city);
 }
 introduce("Delhi", "Mujtaba");


 //3. Write a function that takes a number and prints whether it is "Even" or "Odd".
 function EvenOdd (num)
 {
    if(num % 2 == 0)
    {
        console.log("Even")
    }
    else
    {
        console.log("Odd")
    }
 }

 EvenOdd(10) // Even
 EvenOdd(7) // Odd


 //4. Write a function that takes n and prints all number from n down to 1.
 function down(dig)

 {
    for(let i = dig; i >= 1; i--)
    {
        console.log(i)
    }
 }
 down(100)


 //5. Write function that takes a number to print table from 1 to 10.
 function PrintTable(m) {
    for (let i = 1; i <= 10; i++) {
        console.log(m, "x", i, "=", m * i);
    }
}

PrintTable(7);


//7. Write a function that returns the square of a number.
function sqr(z)
{
    return z*z
}

console.log(sqr(7))