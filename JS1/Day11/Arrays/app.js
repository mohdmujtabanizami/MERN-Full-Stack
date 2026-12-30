var arr = [1,2,3,4,5]

//for-of
var sum = 0
for(let ok of arr)
{
    sum+= ok
}
console.log(sum)


//for
for(var i = 0; i < arr.length; i++)
{
    console.log(arr[i])
}

//revesre (for)
for(var i = arr.length - 1; i >= 0; i--)
{
    console.log(arr[i])
}

//while










var arr = [10,20,30,40]

var sum = 0
{
for(let item of arr)
{
    sum += item

}
return(sum / arr.length)
}