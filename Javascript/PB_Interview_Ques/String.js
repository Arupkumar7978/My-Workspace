/* 1. Question: Write a function that reverses a given string.
Input : Hello
Output: olleH
*/

function reverseString(str) {
  return str.split("").reverse().join("");
}
// console.log(reverseString("Hello"));

//2.Question: Write a function that removes duplicates from an array.

function removeDuplicatesFromArray(arr) {
  const unique = new Set();
  arr.forEach((e) => {
    if (!unique.has(e)) unique.add(e);
  });
  return unique;
}

// console.log(findMissingNumber([1, 2, 3, 4, 5, 7])); // 6

function reverseEachWord(str) {
  function reverseWord(word) {
    return word.split("").reverse().join("");
  }

  let finalStr = "";
  str.split(" ").forEach((word) => (finalStr += " " + reverseWord(word)));

  return finalStr;
}

var string = "India is my country";

// console.log(reverseEachWord(string));

function capitalize(str) {
  function capitalizeWord(word) {
    return word[0].toUpperCase() + word.slice(1);
  }

  let finalStr = "";
  str.split(" ").forEach((word) => (finalStr += " " + capitalizeWord(word)));

  return finalStr;
}


console.log(capitalize("arup kumar padhi"));
