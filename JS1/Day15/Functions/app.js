//Functions

function sayHello() {
    console.log("Hello World!");
}
sayHello();
sayHello();



function sayHelloName(name) {
    console.log("Hello " + name);
}
sayHelloName("Alice");
sayHelloName("Bob");



function sayHelloFullName(firstName, lastName) {
    console.log("Hello " + firstName + " " + lastName);
}
sayHelloFullName("Mohd","Mujtaba");
sayHelloFullName("John", "Doe");


//

function sum(a, b) 
{
    console.log(a + b);
}
sum(5, 10); //15
sum(20, 30); //50

//
function greet(name)
{
    console.log("Hello my name is", name)
}
greet("Mohd");
greet("John");

//
function demo(X)
{
    console.log(X)
}
demo() //undefined

//
function sumnum(m, n, o, p, q)
{
    console.log(m + n + o)
}
sumnum(4, 5, 6) //(since p and q are undefined)

//
function summus(t, u, v, w, x) //()parameter
{
    console.log(t + u + v + w + x)
}
summus(4, 5) //arguments //()NaN



//

function add(g,h)
{
    return g+h
}

console.log(add(7,10))

//
function greet()
{
    console.log("Hello")
    return 49
}

console.log(greet())

//

function greet()
{
    console.log("Hello")
    return 49
}

var val = greet()
console.log(val)
