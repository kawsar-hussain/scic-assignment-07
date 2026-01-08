// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"

//? solve ⬇️

const reverseString = (text) => {
  const reverse = text.split("").reverse().join("");
  console.log(reverse);
};

reverseString("hello");
