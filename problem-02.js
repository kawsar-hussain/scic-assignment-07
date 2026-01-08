// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

//? solve ⬇️

const countVowels = (text) => {
  const vowels = ["a", "e", "i", "o", "u"];
  const vowel = vowels.map((t) => t);
  //   const array = text.split("").filter((t) => vowel.includes(t)).length;
  const array = text.split("");
  const vowelArray = [];
  for (let t of array) {
    if (vowel.includes(t)) {
      vowelArray.push(t);
    }
  }
  console.log(vowelArray.length);
};

countVowels("programming");
