//Loops


//Q1. Check Prime number

var n = 10007;
var isPrime = true;
var count = 2;

//we can use 3 methods to find the number is prime or not


//while(count < n)     
//while(count<Math.ceil(n/2))
while(count * count <= n)
{
    console.log("OK");
    if(n % count == 0){
        isPrime = false;
        break;
    }
    count ++;
}
console.log(isPrime)

// OR but not useful

var n = 778;
var i=1;
var count = 0;

while(i < n)
{
    console.log("OK");
    if(n % i == 0){
        count++;
    }
    i++;
}
if(count==2)
{
    console.log("Prime Number");
}
else
{
    console.log("Not Prime Number");
}


//iteration

var n=90;
var i = 1;

while(i<=n)
{
    if(i % 3 == 0) //not want to print number which is divisible by 3
    {
        i++
        continue
    }
    console.log(i);
    i++
}




//
var n = 1234512345
var ans = 0

console.log(Math.ceil(Math.log10(n)))

while(n > 0)
{
    ans++
    n = Math.floor(n / 10)
}





//

var n = 12345
var sum = 0


while(n > 0)
{

    var lastDigit = n % 10
    sum += lastDigit
    n = Math.floor(n / 10)

}



console.log(sum)




var test = 100
console.log(Math.floor(Math.log10(test)) + 1)