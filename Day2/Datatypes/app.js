// number

 var num = 10.0006
 console.log(num.toFixed(4))


 string
 var str = 'hello world'
 console.log(str)

 var str2 = "hello world 2"
 console.log(str2)
 var str3 = `hello world 3`
 console.log(str3)

 var ex = "1234567"
 console.log(ex)



 console.log(typeof(num))
 console.log(typeof(ex))

 console.log(typeof num)
 console.log(typeof ex)






 let str = "HELLO MY NAME IS SHUBHAM."
 let msg = "               Hello ji kya haal hain.             "


 console.log(str.length)
 console.log(str.toUpperCase())
 console.log(str.toLowerCase())
 console.log(str.charAt(1))
 console.log(str[1])
 console.log(str.includes("EL", 10))
 console.log(str.indexOf("M", 7)) // first occurence
 console.log(str.lastIndexOf("Z"))
 console.log(str.startsWith("H"))
 console.log(str.endsWith("."))


console.log(msg.trim())
console.log(msg.trimEnd())
console.log(msg.trimStart())

// concatenation
 var a = "harry"
 var b = "potter"


console.log(a + " " + b)

console.log(a, b)
 console.log(a + b)
 console.log(a.concat(b))
 console.log(b.concat(a))


// slice

 var str = "i ate a pudding for breakfast."

console.log(str.slice(4))
console.log(str.slice(4, 10))
console.log(str.slice(-10))
console.log(str.slice(-10,-5))
console.log(str.slice(3,-4))
console.log(str.slice(-28,28))


var str = "missisipi"

console.log(str.replace("i", "a"))
console.log(str.replaceAll("i", "a"))
console.log(str.repeat(5))

console.log(str.padStart(15, "0"))
console.log(str.padEnd(15, "0"))

var otp = "125345"

console.log(otp.padEnd(6, 0))