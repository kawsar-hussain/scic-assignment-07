// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9

//? solve ⬇️

const checkLargestNumber = (numbers) => {
  let largestNumber = numbers[0];
  for (let n of numbers) {
    if (n > largestNumber) {
      largestNumber = n;
    }
  }
  console.log(largestNumber);
};

checkLargestNumber([5, 1, 9, 3, 20, 0]);
