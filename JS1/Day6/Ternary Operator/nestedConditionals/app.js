//Nested Ternary Operator


// Q1. Positive, Negative or Zero + Even/Odd
// Take a number n.
// - If n is positive, check whether it is even or odd and print
//   "Positive Even" or "Positive Odd".
// - Otherwise, if n is negative, print "Negative".
// - Otherwise print "Zero".
// Example: n = 8   -> "Positive Even"
//          n = -3  -> "Negative"
var n=20

if(n==0){
    console.log("Zero")
}

else if(n>0)
{
if(n%2==0){
    console.log("+ve,Even")
}
else{
    console.log("+ve,Odd")
}
}
else{
    if(n%2==0){
        console.log("-ve,Even")
    }
    else{
        console.log("-ve,Odd")
    }
}


//Q2. Largest of Three Numbers
// Take three numbers a, b and c. Print the largest one.
// Example: a = 10, b = 25, c = 7  -> 25

var a=1
var b=2
var c=7

if(a > b && a > c)
{
    console.log("A")
}
else
{
    if(b > a && b > c)
    {
        console.log("B")
    }
    else
    {
        console.log("C")
    }
}


//and

var a=1
var b=2
var c=7

if(a>b && a>c){
    console.log("a is greater among three")
}
else if(b>a && b>c){                            
    console.log("b is greater among three")     
}
else{
    console.log("c is greater among three")
}


//Q3. Voting Eligibility
// Take age and a variable hasVoterId (true/false).
// - If age >= 18:
//      - If hasVoterId is true, print "You can vote"
//      - Else print "Get your Voter ID first"
// - Else print "You are too young to vote"
// Example: age = 20, hasVoterId = false -> "Get your Voter ID first"

var age=18
var hasVoterId=true

//if (age>=18 && hasVoterId==true){
//    console.log("Eligible to vote")
//}
//else
//{
 //   console.log("Not Eligible to vote")
//}


if(age>=18)
{
    if(hasVoterId==true){
        console.log("Eligible to vote")
    }
    else{
        console.log("Get your Voter ID first")
    
    }
}
else{
        console.log("You are too young to vote")
    }

//and

var age=15
var hasVoterId=true
if(age>=18)
{
    if(hasVoterId==true){
        console.log("Eligible to vote")
    }
    else{
        console.log("Get your Voter ID first")
    
    }
}
else{
        console.log("You are too young to vote")
    }




//Q4. Login System
// Take username and password.
// - If username is "admin":
//      - If password is "1234", print "Login Successful"
//      - Else print "Wrong Password"
// - Else print "User not found"

var username="admin"
var password="1234"

if(username=="admin")
{
    if(password=="123"){
        console.log("Login Successful")
    }
    else{
        console.log("Wrong Password")
    }
}
else{
    console.log("User not found")
}

//and

var username="admin"
var password="123"
if(username=="admin")
{
    if(password=="123"){
        console.log("Login Successful")
    }
    else{
        console.log("Wrong Password")
    }
}
else{
    console.log("User not found")
}

// Q5. Grade Calculator
// Take marks (0 - 100).
// - If marks are between 0 and 100 (valid):
//      - 90 and above -> "A"
//      - 75 to 89     -> "B"
//      - 50 to 74     -> "C"
//      - below 50     -> "Fail"
// - Else print "Invalid Marks"
// Example: marks = 82  -> "B"
//          marks = 120 -> "Invalid Marks"

var marks=77
if(marks>=0 && marks<=100)
{
    if(marks>=90)
    {
        console.log("A")
    }
    else if(marks>=75)
    {
        console.log("B")
    }
    else if(marks>=50)
    {
        console.log("C")
    }
    else
    {
        console.log("Fail")
    }
}
else
{
    console.log("Invalid Marks")
}




//Q6. Leap Year
// Take a year and check whether it is a leap year.
// Rules:
// - If divisible by 4:
//      - If divisible by 100:
//          - If divisible by 400 -> Leap Year
//          - Else -> Not a Leap Year
//      - Else -> Leap Year
// - Else -> Not a Leap Year
// Example: 2000 -> "Leap Year", 1900 -> "Not a Leap Year", 2024 -> "Leap Year"

var year=2000

if(year%4==0){
    if(year%100==0){
        if(year%400==0){
            console.log("Leap Year")
        }
        else{
            console.log("Not a Leap Year")
        }
    }
    else{
        console.log("Leap Year")
    }
}
else{
    console.log("Not a Leap Year")
}

//and

var year=1900

if(year%4==0){
    if(year%100==0){
        if(year%400==0){
            console.log("Leap Year")
        }
        else{
            console.log("Not a Leap Year")
        }
    }
    else{
        console.log("Leap Year")
    }
}
else{
    console.log("Not a Leap Year")
}

//and

var year=2024

if(year%4==0)
    {
        if(year%100==0)
        {
            if(year%400==0)
            {
            console.log("Leap Year")
            }
            else
                {
                    console.log("Not a Leap Year")
                }
        }
    else
        {
         console.log("Leap Year")
        }
}
else
    {
    console.log("Not a Leap Year")
    }


//Q7. Movie Ticket Price
// Take age and day (e.g. "Monday", "Sunday").
// - If age < 12:
//      - If day is "Sunday" -> price 100
//      - Else -> price 80
// - Else:
//      - If day is "Sunday" -> price 250
//      - Else -> price 200
// Print the ticket price.

var age=18
var day="Sunday"

if(age<12)
{if(day=="Sunday")
{
    console.log("Ticket Price is 100")
}
else
{
    console.log("Ticket Price is 80")
}
}
else
{
    if(day=="Sunday")
    {
        console.log("Ticket Price is 250")
    }
    else{
        console.log("Ticket Price is 200")
    }
}


//Q8. Traffic Light with Pedestrian
// Take light ("red", "yellow", "green") and isPedestrian (true/false).
// - If light is "red":
//      - If isPedestrian -> "You can cross the road"
//      - Else -> "Stop the vehicle"
// - Else if light is "yellow" -> "Get ready"
// - Else if light is "green":
//      - If isPedestrian -> "Wait, don't cross"
//      - Else -> "Go"
// - Else -> "Invalid light"


var light=("Red")
var isPedestrian=true

if(light=="Red")
{
    if(isPedestrian==true)
    {
        console.log("You can cross the road")
    }
    else{
        console.log("Stop the vehicle")
    }
}
else if(light=="Yellow")
{
    console.log("Get ready")
}
else if(light=="Green")
{
    if(isPedestrian==true)
    {
        console.log("Wait, dont cross")
    }
    else{
        console.log("Go")
    }
}
else
{
    console.log("Invalid light color")
}



// Q9. Triangle Type
// Take three sides a, b, c.
// - First check if it is a valid triangle
//   (sum of any two sides must be greater than the third side).
// - If valid:
//      - All sides equal       -> "Equilateral"
//      - Any two sides equal   -> "Isosceles"
//      - No sides equal        -> "Scalene"
// - Else -> "Not a valid triangle"
// Example: 3, 3, 3 -> "Equilateral", 1, 2, 10 -> "Not a valid triangle"

var a=3
var b=4
var c=5

if(a+b>c && b+c>a && a+c>b)
{
if(a==b && b==c)
{
    console.log("Equilateral Triangle")
}
else if(a!=b && b!=c && a!=c)
{
    console.log("Scalene Triangle")
}
else
{
    console.log("Isosceles Triangle")
}
}
else{
    console.log("Not a valid triangle")
}



// Q10. ATM Withdrawal
// Take balance, withdrawAmount and pinCorrect (true/false).
// - If pinCorrect:
//      - If withdrawAmount <= balance:
//          - If withdrawAmount is a multiple of 100 -> "Please collect your cash"
//          - Else -> "Amount must be in multiples of 100"
//      - Else -> "Insufficient Balance"
// - Else -> "Wrong PIN"

var balance=1000
var withdrawAmount=500
var pinCorrect=true

if(pinCorrect==true)
{
    if(withdrawAmount<=balance)
    {
        if(withdrawAmount%100==0)
        {
            console.log("Please collect your cash")
        }
        else
        {
            console.log("Amount must be in multiples of 100")
        }
    }
    else
    {
        console.log("Insufficient Balance")
    }
}
else
{
    console.log("Wrong PIN")
}



// Q11. Weather Advice
// Take temperature and isRaining (true/false).
// - If temperature > 30:
//      - If isRaining -> "Hot and rainy, carry an umbrella"
//      - Else -> "Hot day, stay hydrated"
// - Else if temperature >= 15:
//      - If isRaining -> "Pleasant but rainy"
//      - Else -> "Perfect weather"
// - Else:
//      - If isRaining -> "Cold and rainy, stay inside"
//      - Else -> "Cold day, wear a jacket"

var temperature=32
var isRaining=true

if(temperature>30)
{
    if(isRaining==true)
    {
        console.log("Hot and rainy, carry an umbrella")
    }
    else
    {
        console.log("Hot day, stay hydrated")
    }
}

else if(temperature>=15)
{
    if(isRaining==true)
    {
        console.log("Pleasant but rainy")
    }
    else
    {
        console.log("Perfect weather")
    }
}
else
{
    if(isRaining==true)
    {
        console.log("Cold and rainy, stay inside")
    }
    else
    {
        console.log("Cold day, wear a jacket")
    }
}



// Q12. Electricity Bill Discount
// Take units consumed and isSeniorCitizen (true/false).
// - If units > 300:
//      - If isSeniorCitizen -> "20% discount"
//      - Else -> "10% discount"
// - Else:
//      - If isSeniorCitizen -> "5% discount"
//      - Else -> "No discount"

var unitsConsumed=350
var isSeniorCitizen=true

if(unitsConsumed>300)
{
    if(isSeniorCitizen==true)
    {
        console.log("20% discount")
    }
    else
    {
        console.log("10% discount")
    }
}
else
{
    if(isSeniorCitizen==true)
    {
        console.log("5% discount")
    }
    else
    {
        console.log("No discount")
    }
}



// Q13. Character Type
// Take a single character ch.
// - If it is an alphabet (a-z or A-Z):
//      - If it is a vowel (a, e, i, o, u - any case) -> "Vowel"
//      - Else -> "Consonant"
// - Else if it is a digit (0-9) -> "Digit"
// - Else -> "Special Character"
// Example: "M" -> "Vowel", "7" -> "Digit", "#" -> "Special Character"

var ch='M'

if((ch>='a' && ch<='z') || (ch>='A' && ch<='Z'))
{
    if(ch=='a' || ch=='e' || ch=='i' || ch=='o' || ch=='u' || ch=='A' || ch=='E' || ch=='I' || ch=='O' || ch=='U')
    {
        console.log("Vowel")
    }
    else
    {
        console.log("Consonant")
    }
}
else if(ch>='0' && ch<='9')
{
    console.log("Digit")
}
else
{
    console.log("Special Character")
}


// Q14. Number Divisibility
// Take a number n.
// - If n is divisible by 3:
//      - If n is also divisible by 5 -> "Divisible by both 3 and 5"
//      - Else -> "Divisible by 3 only"
// - Else:
//      - If n is divisible by 5 -> "Divisible by 5 only"
//      - Else -> "Divisible by neither"
// Example: 15 -> "Divisible by both 3 and 5", 10 -> "Divisible by 5 only"

var n=15

if(n%3==0)
{
    if(n%5==0)
    {
        console.log("Divisible by both 3 and 5")
    }
    else
    {
        console.log("Divisible by 3 only")
    }
}
else
{
    if(n%5==0)
    {
        console.log("Divisible by 5 only")
    }
    else
    {
        console.log("Divisible by neither")
    }
}


// Q15. Shopping Discount
// Take billAmount and isMember (true/false).
// - If isMember:
//      - If billAmount > 5000 -> 20% discount
//      - Else -> 10% discount
// - Else:
//      - If billAmount > 5000 -> 5% discount
//      - Else -> No discount
// Print the final amount to be paid after the discount.
// Example: billAmount = 7000, isMember = true -> 4900

var billAmount = 7000;
var isMember = true;

if(isMember) {
    if(billAmount > 5000) {
        console.log("20% discount")
    } else {
        console.log("10% discount")
    }
}
else {
    if(billAmount > 5000) {
        console.log("5% discount")
    }
    else {
        console.log("No discount")
    }
}




// Q16. Driving License
// Take age, passedTest (true/false) and hasLearnerLicense (true/false).
// - If age >= 18:
//      - If hasLearnerLicense:
//          - If passedTest -> "License Approved"
//          - Else -> "Please clear the driving test"
//      - Else -> "Apply for a learner license first"
// - Else -> "Not eligible, you must be 18+"

var age = 20;
var passedTest = true;
var hasLearnerLicense = true;

if(age >= 18) {
    if(hasLearnerLicense) {
        if(passedTest) {
            console.log("License Approved");
        } else {
            console.log("Please clear the driving test");
        }
    } else {
        console.log("Apply for a learner license first");
    }
} else {
    console.log("Not eligible, you must be 18+");
}




// Q17. Smallest of Three Numbers
// Take three numbers a, b and c. Print the smallest one
// using only nested if-else (no Math.min).
// Example: a = 17, b = 7, c = 10 -> 7

var a = 17;
var b = 7;
var c = 10;

if(a<b && a<c) {
    console.log("Smallest number is: " + a);
}
else if(b<a && b<c) {
    console.log("Smallest number is: " + b);
}
else {
    console.log("Smallest number is: " + c);
}



// Q18. Exam Result with Attendance
// Take marks and attendance (percentage).
// - If attendance >= 75:
//      - If marks >= 40 -> "Pass"
//      - Else -> "Fail"
// - Else:
//      - If marks >= 90 -> "Allowed due to excellent marks - Pass"
//      - Else -> "Detained due to low attendance"

var marks = 91;
var attendance = 79;

if(attendance >= 75) {
    if(marks >= 40) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }
} else {
    if(marks >= 90) {
        console.log("Allowed due to excellent marks - Pass");
    } else {
        console.log("Detained due to low attendance");
    }
}




// Q19. Quadrant Finder
// Take x and y coordinates of a point.
// - If x > 0:
//      - If y > 0 -> "1st Quadrant"
//      - Else if y < 0 -> "4th Quadrant"
//      - Else -> "On X-axis"
// - Else if x < 0:
//      - If y > 0 -> "2nd Quadrant"
//      - Else if y < 0 -> "3rd Quadrant"
//      - Else -> "On X-axis"
// - Else:
//      - If y == 0 -> "Origin"
//      - Else -> "On Y-axis"
// Example: x = -2, y = 5 -> "2nd Quadrant"

var x = -2;
var y = 5;

if(x > 0) {
    if(y > 0) {
        console.log("1st Quadrant");
    } else if(y < 0) {
        console.log("4th Quadrant");
    } else {
        console.log("On X-axis");
    }
} else if(x < 0) {
    if(y > 0) {
        console.log("2nd Quadrant");
    } else if(y < 0) {
        console.log("3rd Quadrant");
    } else {
        console.log("On X-axis");
    }
} else {
    if(y == 0) {
        console.log("Origin");
    } else {
        console.log("On Y-axis");
    }
}





// Q20. Restaurant Food Order
// Take isVeg (true/false) and isSpicy (true/false) and hungerLevel ("high" / "low").
// - If isVeg:
//      - If isSpicy:
//          - If hungerLevel is "high" -> "Paneer Tikka Thali"
//          - Else -> "Chilli Paneer"
//      - Else:
//          - If hungerLevel is "high" -> "Veg Biryani"
//          - Else -> "Veg Sandwich"
// - Else:
//      - If isSpicy:
//          - If hungerLevel is "high" -> "Chicken Biryani"
//          - Else -> "Chilli Chicken"
//      - Else:
//          - If hungerLevel is "high" -> "Butter Chicken with Naan"
//          - Else -> "Chicken Soup"

var isVeg = false;
var isSpicy = true;
var hungerLevel = "high";

if(isVeg) {
    if(isSpicy) {
        if(hungerLevel === "high") {
            console.log("Paneer Tikka Thali");
        } else {
            console.log("Chilli Paneer");
        }
    } else {
        if(hungerLevel === "high") {
            console.log("Veg Biryani");
        } else {
            console.log("Veg Sandwich");
        }
    }
} else {
    if(isSpicy) {
        if(hungerLevel === "high") {
            console.log("Chicken Biryani");
        } else {
            console.log("Chilli Chicken");
        }
    } else {
        if(hungerLevel === "high") {
            console.log("Butter Chicken with Naan");
        } else {
            console.log("Chicken Soup");
        }
    }
}



