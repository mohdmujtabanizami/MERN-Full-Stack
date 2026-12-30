//1. Simple Arrangement
// Given an array A (0 indexed) of n integers from 0 to n-1 (each integer exactly once), output an array such that A[i] becomes A[A[i]].


var ans = []

for(var i = 0; i < arr.length; i++)
{
  ans[i] = arr[arr[i]]
}
return ans

//2. JS Dynamic Function Input
//Modify the takeMultipleNumbersAndAdd  such that it can take any number of arguments and return its sum.
//This is JS only question.

let sum = 0;

    for (let num of arr) 
    {
        sum += num;
    }

    return sum;



//3. Minimum Distance Between Even Numbers
//Write a program to find out the shortest distance between two even positive integers in an array arr and print the distance. If there is one or zero even positive integer in the array then return -1.
//Note that if the index of one even positive integer is i and the index of another even positive integer is j then their distance will be |i-j|.

function ArrayProblem6(n, arr) {

  var le = -1
  var sle = -1
  var ans = Infinity
  for(var i = 0; i < arr.length; i++)
  {
    if(arr[i] % 2 == 0 && arr[i] > 0)
    {
      sle = le
      le = i
      if(sle != -1)
      {
        ans = Math.min(ans, Math.abs(sle - le))
      }
    }
  }
  if(ans == Infinity)
  {
    return -1
  }
  else
  {
    return ans
  }
}


//4. Subarray Problem 3
//There is a biker going on a road trip. The road trip consists of n + 1 points at different altitudes. The biker starts his trip on point 0 with altitude equal 0. You are given an integer array gain[] of length n where gain[i] is the net gain in altitude between points i​​​​​​ and i + 1 for all (0 <= i < n).
//Print the highest altitude of a point that the biker reaches in his entire journey.

function largestAltitude(arr) {

var sum = 0
var max = -Infinity

for(let item of arr)
{
  sum += item
  max = Math.max(max, sum)
}
return max

}


//5. Shuffle String
//Given a string s and an integer array indices of the same length.
//The string s will be shuffled such that the character at the ith position moves to indices[i] in the shuffled string.

function shuffleString(arr, s) {

var ans = []

for(let i = 0; i < arr.length; i++)
{
  ans[arr[i]] = s[i]
}
console.log(ans.join(""))

}
