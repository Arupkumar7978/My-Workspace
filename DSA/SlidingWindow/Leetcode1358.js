// Number of Substrings Containing All Three Characters
/* Input: s = "abcabc"
   Output: 10
   Explanation: The substrings containing at least one occurrence of the characters 
     a, b and c are "abc", "abca", "abcab", "abcabc", "bca", "bcab", "bcabc", "cab", "cabc" 
 and "abc" (again).  */

var numberOfSubstrings = function (s) {
  let i = 0;
  let count = 0;
  let map = new Map();
  let n = s.length;

  for (let j = 0; j < s.length; j++) {
    let c = s[j];
    map.set(c, (map.get(c) || 0) + 1);

    while (map.size === 3) {
      count += n - j;
      let leftChar = s[i];
      let freq = map.get(leftChar);
      freq === 1 ? map.delete(leftChar) : map.set(leftChar, freq - 1);
      i++;
    }
  }
  return count;
};

console.log(numberOfSubstrings("abcabc"));
