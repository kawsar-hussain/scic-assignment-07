// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

//? solve ⬇️

const removeDuplicate = (numbers) => {
  const newArray = [];
  for (let n of numbers) {
    if (newArray.includes(n)) {
      continue;
    }
    newArray.push(n);
  }
  console.log(newArray);
};

removeDuplicate([1, 2, 2, 3, 4, 4, 4]);
