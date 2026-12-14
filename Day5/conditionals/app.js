// var n = 83

// switch (n % 2 == 0)
// {
//     case true:
//         console.log("Even")
//         break

//     case false:
//         console.log("Odd")
//         break
// }


// var n = -45

// switch (true)
// {
//     case n < 0:
//         console.log("-ve")
//         break

//     case n > 0:
//         console.log("+ve")
//         break

//     default:
//         console.log("0")
// }


var n = 1

switch (n)
{
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log(31)
        break

    case 2:
        console.log("28/29")
        break

    case 4:
    case 6:
    case 9:
    case 11:
        console.log(30)
        break

    default:
        console.log("Invalid Input")
}



//SWITCH CASE PRACTICE QUESTIONS


//Q1. Day of the Week
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day");
}

// HOW IT WORKS:
// 1. JavaScript takes the value of `day` (3) and compares it strictly (===) against each `case`.
// 2. It skips case 1 and case 2, then finds a match at `case 3:`.
// 3. It prints "Wednesday" and hits `break`, which immediately exits the switch block.
// 4. If `day` is anything outside 1-7 (like 0 or 9), none of the cases match, so `default` runs.


//Q2. Weekday or Weekend
let dayNum = 6;

switch (dayNum) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        console.log("Weekday");
        break;
    case 6:
    case 7:
        console.log("Weekend");
        break;
    default:
        console.log("Invalid Day");
}

// HOW IT WORKS:
// 1. This uses "fall-through" intentionally by stacking cases without `break` statements between them.
// 2. When `dayNum` is 6, JavaScript jumps to `case 6:`.
// 3. Because `case 6:` has no code or `break`, execution falls right through into `case 7:`.
// 4. It prints "Weekend" and finally stops at the `break` under case 7.


// Q3. Simple Calculator
let a = 10;
let b = 5;
let op = "*";

switch (op) {
    case "+":
        console.log(a + b);
        break;
    case "-":
        console.log(a - b);
        break;
    case "*":
        console.log(a * b);
        break;
    case "/":
        console.log(b !== 0 ? a / b : "Cannot divide by zero");
        break;
    default:
        console.log("Invalid Operator");
}

// HOW IT WORKS:
// 1. The switch checks the string inside `op` ("*").
// 2. It matches `case "*":`, multiplies `a * b` (10 * 5 = 50), and logs 50.
// 3. In `case "/":`, a ternary check prevents dividing by zero.
// 4. Any symbol other than +, -, *, or / triggers `default`.


// Q4. Vowel or Consonant
let ch = "e";

switch (ch) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        console.log("Vowel");
        break;
    default:
        console.log("Consonant");
}

// HOW IT WORKS:
// 1. All 5 lowercase vowels are grouped together using fall-through.
// 2. If `ch` matches any of "a", "e", "i", "o", or "u", it runs `console.log("Vowel")` and breaks.
// 3. Every other letter skips the vowel cases and lands in `default`, printing "Consonant".


// Q5. Traffic Light
let light = "green";

switch (light) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Get Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Signal");
}

// HOW IT WORKS:
// 1. Switch compares the string `light` ("green") against each color string.
// 2. Note: `switch` is case-sensitive ("Green" would not match "green" unless you use `light.toLowerCase()`).
// 3. It matches `case "green":`, prints "Go", and exits via `break`.


// Q6. Grade Calculator (using switch(true))
let marks = 82;

switch (true) {
    case marks >= 90 && marks <= 100:
        console.log("A");
        break;
    case marks >= 75 && marks < 90:
        console.log("B");
        break;
    case marks >= 50 && marks < 75:
        console.log("C");
        break;
    case marks >= 35 && marks < 50:
        console.log("D");
        break;
    case marks >= 0 && marks < 35:
        console.log("Fail");
        break;
    default:
        console.log("Invalid Marks");
}

// HOW IT WORKS:
// 1. Normally, switch matches a variable to fixed values. Passing `true` flips the logic:
//    JavaScript now evaluates each `case` expression and runs the first one that equals `true`.
// 2. For `marks = 82`: `marks >= 90` is `false`, so it skips "A".
// 3. `marks >= 75 && marks < 90` evaluates to `true`, which matches `switch (true)`, printing "B".


// Q7. Divisible by 5 (switch on a boolean)
let n = 25;

switch (n % 5 == 0) {
    case true:
        console.log("Divisible by 5");
        break;
    case false:
        console.log("Not divisible by 5");
        break;
}

// HOW IT WORKS:
// 1. The modulus operator `%` finds the remainder of `n / 5`. For 25, `25 % 5` is `0`.
// 2. `0 == 0` evaluates to the boolean `true`.
// 3. `switch (true)` matches `case true:` and prints "Divisible by 5".
// 4. If `n` were 26, `26 % 5` is `1`, `1 == 0` is `false`, matching `case false:`.


// Q8. Season Finder
let m = 7;

switch (m) {
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Spring");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Summer");
        break;
    case 9:
    case 10:
    case 11:
        console.log("Autumn");
        break;
    default:
        console.log("Invalid Month");
}

// HOW IT WORKS:
// 1. Months are grouped into blocks of 3 using fall-through.
// 2. `m = 7` jumps directly to `case 7:`, falls through to `case 8:`, prints "Summer", and breaks.
// 3. Numbers less than 1 or greater than 12 hit `default` ("Invalid Month").


//Q9. Age Category (using switch(true))
let age = 15;

switch (true) {
    case age < 0:
        console.log("Invalid Age");
        break;
    case age <= 12:
        console.log("Child");
        break;
    case age <= 19:
        console.log("Teenager");
        break;
    case age <= 59:
        console.log("Adult");
        break;
    default:
        console.log("Senior Citizen");
}

// HOW IT WORKS:
// 1. Because cases are checked from top to bottom, we don't need lower bounds (like `age >= 13 && age <= 19`).
// 2. For `age = 15`: `age < 0` is false; `age <= 12` is false; `age <= 19` is true -> prints "Teenager" and breaks.
// 3. Any age 60 or higher fails all checks above and falls into `default` ("Senior Citizen").


//Q10. Predict the Output & Bonus Fix
// PREDICTED OUTPUT OF ORIGINAL CODE:
// Two
// Three
// Default
//
// WHY THIS HAPPENS:
// 1. `x` is 2, so JavaScript skips `case 1:` and jumps straight to `case 2:`.
// 2. It prints "Two".
// 3. Because there is NO `break` keyword after `case 2:`, JavaScript does NOT stop checking.
//    It blindly executes every single line below the matching case—including `case 3:` and `default:`—until
//    the closing curly brace `}` is reached. This behavior is called "unintended fall-through".

// BONUS FIX (with `break` added):
var x = 2;

switch (x) {
    case 1:
        console.log("One");
        break;
    case 2:
        console.log("Two");
        break; // Stops execution here so "Three" and "Default" do not run
    case 3:
        console.log("Three");
        break;
    default:
        console.log("Default");
}



// 1
// var day = 2

// switch (day) {
//     case 1:
//         console.log("Monday")
//         break;

//     case 2:
//         console.log("Tuesday")
//         break;

//     case 3:
//         console.log("wed")
//         break;

//     case 4:
//         console.log("thur")
//         break;

//     case 5:
//         console.log("fri")
//         break;

//     case 6:
//         console.log("sat")
//         break;

//     case 7:
//         console.log("sun")
//         break;

//     default:
//         console.log("Invalid Input")
//         break;
// }


// 2
// var day = 77

// switch(true)
// {
//     case day >= 1 && day <= 5 :
//         console.log("Weekday")
//         break
    
//     case day >= 6 && day <= 7 :
//         console.log("Weekend")
//         break

//     default : 
//         console.log("Invalid Input")
//         break
// }



// 3
// var a = 10
// var b = 22
// var op = "*"

// switch(op)
// {
//     case "+" :
//         console.log(a + b)
//         break
//     case "-" :
//         console.log(a - b)
//         break
//     case "*" :
//         console.log(a * b)
//         break
//     case "/" : 
//         console.log(a / b)
//         break

//     default : 
//         console.log("Invalid Operator")
// }


// 4 
// var ch = "z"

// switch(true)
// {
//     case ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u" :
//         console.log("Vowel")
//         break

//     default :
//         console.log("Consonant")
// }


// 6
// var marks = 101

// switch(true)
// {

//     case marks < 0 || marks > 100 : 
//         console.log("Invalid INput")
//         break


//     case marks >= 90 :
//         console.log("A")
//         break

//     case marks >= 75:
//         console.log("B")
//         break

//     default :
//         console.log("Fail")

// }