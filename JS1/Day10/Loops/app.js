//For loops

//1.

for(var i = 1; i <= 10; i++)
{
    console.log(i)
}


//2.
var i = 1
for(;;) //decleration, condition, incr/decr
{
    if(i > 10)
    {
        break
    }
    console.log(i)
}


//3.
var i =1

for(; i <= 10; i++)
{
    console.log(i)
}


// //4. While loop example
// var i = 1

// while(i <= 10)
// {
//     if(i == 3)
//     {
//         i++
//         continue
//     }
//     console.log(i)
//     i++
// }



// //5.
// for(var i = 1; i <= 10; i++) // same exapmle above while loop
// {
//     if(i == 3)
//     {
//         continue
//     }
//     console.log(i)
// }


//6.
for(var i = 100; i >= 1; i--)
{
    console.log(i)
}


//7.
for(var i = 2; i <= 50; i++)
{
    console.log(i)
}


//8.
var sum = 0
for(var n = 1234567; n > 0; n = Math.floor(n / 10))
{
    var ld = n % 10
    sum += ld
}
console.log(sum)


//9.
var n = 11
var isPrime = true
for(var i = 2; i * i <= n; i++)
{
    if(n % i == 0)
    {
        isPrime = false
        break
    }
}
console.log(isPrime)


//10.
var n = 12345654321
var copy = n
var rev = 0
for(; n > 0; n = Math.floor(n / 10))
{
    var ld = n % 10
    rev = rev * 10 + ld
}
if(copy == rev)
{
    console.log("Palindrome")
}
else
{
    console.log("Not a Palindrome")
}


//do-while

do
{
    console.log(count)
    count ++
}
while(count <= end)


//dialogue box

prompt()

//
alert()

//
confirm()


//

var PIN
do
{
    PIN = prompt("ENTER YOUR PIN")
}
while(PIN != 8520)