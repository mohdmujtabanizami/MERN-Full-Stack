// boolean

var a = true
let b = false
console.log(a, b)
console.log(typeof a)



// undefined , null
var n;
var n2 = null
var n3 = undefined
console.log(n)
console.log(n2)
console.log(n3)


var p = 10
p = null


//Arithmetic operators
console.log(2 +3)
console.log(2 - 3)
console.log(2 * 3)
console.log(4 / 2)
console.log(45 % 2)
console.log(2 ** 3)
console.log(8 ** (1/3))


var age = 24
console.log(age++)  // console.log(age++) post increment
console.log(age)    //var NewAge = age++

var age = 24
console.log(++age)  // console.log(++age) pre increment
console.log(age)    //var NewAge = ++age

var age = 24
console.log(age--)  //console.log(age--) post decrement
console.log(age)    // var NewAge = age--

var age = 24
console.log(--age)  //console.log(--age) pre decrement
console.log(age)    //var NewAge = --age



//assignment operators
var a=5;
a+=5; // a= a+5;
console.log(a)
a-=2; // a= a-2;
console.log(a)
a*=3; // a= a*3;
console.log(a)
a/=2; // a= a/2;
console.log(a)
a%=2; // a= a%2;
console.log(a)
a**=3; // a= a**3;
console.log(a)


//logical operators
console.log(true && true)  //true
console.log(true && false) //false
console.log(false && true) //false
console.log(false && false)//false

console.log(true || true)  //true
console.log(true || false) //true
console.log(false || true) //true
console.log(false || false)//false

console.log(!true)  //false
console.log(!false) //true


//comparison operators
console.log(2 == 2)  //true
console.log(2 == 3)  //false
console.log(2 == "3")  //false
console.log(true == "true")  //true

console.log(2 === 2)  //true
console.log(2 === "2")  //false
console.log(2 === 3)  //false

console.log( 2> 3)  //false
console.log( 2< 3)  //true
console.log( 2>= 3)  //false
console.log( 2<= 3)  //true

console.log( 2!= 3)  //true
console.log( 2!= 2)  //false
console.log( 2!== 2)  //false
console.log( 2!== "2")  //true





// ==========================================
// PREDICT THE OUTPUT - MIXED OPERATORS
// ==========================================


// Question 1.
var a1 = 5
var b1 = a1++ * 2 + --a1

// Answer: 5, 15
// 5 * 2 + 5 = 15
// a1 = 5

console.log("Q1:", a1, b1)


// Question 2.
// Answer: 8
// 2 + 3 * 16 % 7
// 2 + 48 % 7 = 8

console.log("Q2:", 2 + 3 * 4 ** 2 % 7)


// Question 3.
// Answer: 4.5
// (10 - 4) / 4 * 3
// 6 / 4 * 3 = 4.5

console.log("Q3:", (10 - 4) / 2 ** 2 * 3)


// Question 4.
var c1 = 3
c1 += c1++ + ++c1

// Answer: 11
// 3 + 3 + 5 = 11

console.log("Q4:", c1)


// Question 5.
// Answer: true
// 10 > 5 = true
// 3 * 2 == 6 = true
// true && true = true

console.log("Q5:", 10 > 5 && 3 * 2 == 6)


// Question 6.
// Answer: true
// !(8 > 7) = false
// 9 % 2 === 1 = true
// false || true = true

console.log("Q6:", !(4 + 4 > 7) || 9 % 2 === 1)


// Question 7.
var d1 = 10
var e1 = d1-- + --d1 * 2

// Answer: 8, 26
// 10 + 8 * 2 = 26
// d1 = 8

console.log("Q7:", d1, e1)


// Question 8.
var h1 = 4
h1 **= 2 - 1 + 1

// Answer: 16
// 2 - 1 + 1 = 2
// 4 ** 2 = 16

console.log("Q8:", h1)


// Question 9.
var i1 = 5
var r1 = i1++ > 5 ? i1 * 2 : i1 * 3

// Answer: 6, 18
// 5 > 5 = false
// 6 * 3 = 18

console.log("Q9:", i1, r1)


// Question 10.
var t1 = 7
t1 %= 4
t1 *= t1++

// Answer: 9
// 7 % 4 = 3
// 3 * 3 = 9

console.log("Q10:", t1)


// Question 11.
var v1 = 1
var w1 = v1++ + v1++ + v1++

// Answer: 4, 6
// 1 + 2 + 3 = 6
// v1 = 4

console.log("Q11:", v1, w1)


// Question 12.
var m1 = 10
m1 -= m1++ - --m1

// Answer: 10
// 10 - 10 = 0
// 10 - 0 = 10

console.log("Q12:", m1)


// Question 13.
var n1 = 2
n1 = n1++ + n1++ * n1++

// Answer: 14
// 2 + 3 * 4
// 2 + 12 = 14

console.log("Q13:", n1)


// Question 14.
// Answer: 7
// 5 % 9 = 5
// 5 - (-2) = 7

console.log("Q14:", 5 % 3 ** 2 - -2)


// Question 15.
// Answer: false
// 20 - 12 >= 8 = true
// !(15 % 4 == 3) = false
// true && false = false

console.log("Q15:", 20 - 4 * 3 >= 8 && !(15 % 4 == 3))


// Question 16.
var p1 = 6
var q1 = ++p1 * 2 === 14 && p1-- !== 7

// Answer: 6, false
// 7 * 2 === 14 = true
// 7 !== 7 = false
// p1 = 6

console.log("Q16:", p1, q1)


// Question 17.
var s1 = 3
s1 *= 2 + 3
s1 -= s1 % 4

// Answer: 12
// 3 * 5 = 15
// 15 - 3 = 12

console.log("Q17:", s1)


// Question 18.
// Answer: 8
// 2 ** (3 ** 2) = 512
// 512 / 64 = 8

console.log("Q18:", 2 ** 3 ** 2 / 64)


// Question 19.
// Answer: 0
// (-2) ** 2 = 4
// -(2 ** 2) = -4
// 4 + (-4) = 0

console.log("Q19:", (-2) ** 2 + -(2 ** 2))


// Question 20.
var k1 = 8
var l1 = k1-- - --k1 + k1++

// Answer: 7, 8
// 8 - 6 + 6 = 8
// k1 = 7

console.log("Q20:", k1, l1)


// Question 21.
// Answer: 8.5
// 17 % 5 * 3 + 10 / 4
// 2 * 3 + 2.5 = 8.5

console.log("Q21:", 17 % 5 * 3 + 10 / 4)


// Question 22.
var g1 = 5
g1 += g1 *= 2

// Answer: 15
// 5 * 2 = 10
// 5 + 10 = 15

console.log("Q22:", g1)


// Question 23.
var x1 = 4
var y1 = x1++ + x1++ > 9 || x1 === 6

// Answer: 6, true
// 4 + 5 = 9
// 9 > 9 = false
// 6 === 6 = true

console.log("Q23:", x1, y1)


// Question 24.
// Answer: 1
// 100 / 10 / 2 * 5 = 25
// 25 % 3 = 1

console.log("Q24:", 100 / 10 / 2 * 5 % 3)


// Question 25.
var o1 = 3
o1 **= o1-- - 1

// Answer: 9
// 3 - 1 = 2
// 3 ** 2 = 9

console.log("Q25:", o1)


// Question 26.
// Answer: false
// !(3 >= 3) = false
// !(2 > 3) = true
// false == true = false

console.log("Q26:", !(3 >= 3) == !(2 > 3))


// Question 27.
var z1 = 9
z1 /= 3
z1 += ++z1

// Answer: 7
// 9 / 3 = 3
// 3 + 4 = 7

console.log("Q27:", z1)


// Question 28.
var aa = 2
var bb = 3
var cc = aa++ * bb-- + ++aa * --bb

// Answer: 4, 1, 10
// 2 * 3 = 6
// 4 * 1 = 4
// 6 + 4 = 10

console.log("Q28:", aa, bb, cc)


// Question 29.
// Answer: true
// 7 > 3 = true
// 2 ** 3 === 8 = true
// true === true = true

console.log("Q29:", (7 > 3) === (2 ** 3 === 8))


// Question 30.
// Answer: 17
// 1 + 2 * 9 - 2 % 3
// 1 + 18 - 2 = 17

console.log("Q30:", 1 + 2 * 3 ** 2 - 4 / 2 % 3)


// Question 31.
var r9 = 10
r9 %= 3 + 4
r9 **= 2
r9 -= ++r9

// Answer: -1
// 10 % 7 = 3
// 3 ** 2 = 9
// 9 - 10 = -1

console.log("Q31:", r9)