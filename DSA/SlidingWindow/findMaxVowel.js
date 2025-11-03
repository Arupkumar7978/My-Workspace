const isVowel = (s) =>
  s === "a" || s === "e" || s === "i" || s === "o" || s === "u";

function findMaxVowel(str = "", k) {
  let i = 0;
  let max = -Infinity;
  let n = str.length;
  let count = 0;

  if (k >= n) k = n;
  for (let j = 0; j < str.length; j++) {
    let windowSize = j - i + 1;
    if (isVowel(str[j])) {
      count++;
    }
    if (windowSize === k) {
      max = Math.max(max, count);
      if (isVowel(str[i])) {
        count--;
      }
      i++;
    }
  }
  return max;
}

console.log(findMaxVowel("abciiidef", 3));
console.log(findMaxVowel("aeiou", 2));
console.log(findMaxVowel("aeiou", 5));
console.log(findMaxVowel("leetcode", 3));
