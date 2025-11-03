// function someThing(i) {
//   setTimeout(() => console.log(i), i * 1000);
// }

// for (var i = 0; i < 5; i++) {
//   someThing(i);
// }

// var a = 5;
// (function () {
//   console.log(a);
//   var a = 10;
// })();

Array.prototype.myReduce = function (cb, initialValue) {
  let acc = initialValue;
  for (let i = 0; i < this.length; i++) {
    if (acc) {
      acc = cb(acc, this[i], i, this);
    } else {
      acc = this[i];
    }
  }
  return acc;
};

const arr = [1, 2, 3, 4, 5, 6];

const value = arr.reduce((acc, curr) => acc + curr, 10);

const value1 = arr.myReduce((acc, curr) => acc + curr, 10);

console.log(value, value1);

const map = new Map();
const sum = function (a, b) {
  if (map.has(`${a}-${b}`)) return map.get(`${a}-${b}`);
  console.log("Calculating...");
  const sumValue = a + b;
  const strWrapper = `${a}-${b}`; // `10-20`
  map.set(strWrapper, sumValue);
  return sumValue;
};
// console.log(sum(10, 20));
// console.log(sum(10, 20));

// const a = 10;
// const b = 20;

// console.log(`${a}-${b}`);

// / Power of a string
// The power of the string is the maximum length of a non-empty substring that contains only one unique character.
// Given a string s, return the power of s.

// Example 1:
// Input: s = "leetcode"
// Output: 2
// Explanation: The substring "ee" is of length 2 with the character 'e' only.

// Example 2:
// Input: s = "abbcccddddeeeeedcba"
// Output: 5
// Explanation: The substring "eeeee" is of length 5 with the character 'e' only.

// Constraints:
// 1 <= s.length <= 500
// s consists of only lowercase English letters.

function findHighestConsequtive(str) {
  let max = 1;
  let tempHighest = 1;
  for (let i = 1; i < str.length; i++) {
    if (str[i] === str[i - 1]) {
      tempHighest++;
    } else {
      max = Math.max(max, tempHighest);
      tempHighest = 1;
    }
  }
  max = Math.max(max, tempHighest);
  return max;
}

console.log(findHighestConsequtive("abbcccddddeeeeedcba"));
