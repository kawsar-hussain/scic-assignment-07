// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

//? solve ⬇️

const sumFunction = (numbers) => {
  let sum = 0;
  for (let n of numbers) {
    sum = sum + n;
  }
  console.log(sum);
};

sumFunction([1, 2, 3, 4]);
