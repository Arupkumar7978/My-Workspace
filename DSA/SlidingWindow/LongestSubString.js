// Given a string s, find the length of the longest substring without repeating characters.

function findLongestSubstring(str = "") {
  let i = 0;
  let max = 0;
  const map = new Map();

  for (let j = 0; j < str.length; j++) {
    let s = str[j];
    if (map.has(s)) {
      i = Math.max(i, map.get(s) + 1);
    }
    map.set(s, j);
    max = Math.max(max, j - i + 1);
  }

  return max;
}

const s = "bbbbb";

console.log(findLongestSubstring(s));
