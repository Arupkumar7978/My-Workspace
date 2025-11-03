var findAnagrams = function (s, p) {
  let i = 0;
  let result = [];
  let k = p.length;
  let currentMap = new Map();
  let anagramMap = new Map();
  let matches = 0;

  for (let c of p) {
    anagramMap.set(c, (anagramMap.get(c) || 0) + 1);
  }

  let requiredMatches = anagramMap.size;

  for (let j = 0; j < s.length; j++) {
    let c = s[j];
    currentMap.set(s[j], (currentMap.get(s[j]) || 0) + 1);

    if (anagramMap.has(c)) {
      if (anagramMap.get(c) === currentMap.get(c)) {
        matches++;
      } else if (currentMap.get(c) === anagramMap.get(c) + 1) {
        matches--;
      }
    }

    if (j - i + 1 === k) {
      if (matches === requiredMatches) result.push(i);

      let leftChar = s[i];
      if (anagramMap.has(leftChar)) {
        if (currentMap.get(leftChar) === anagramMap.get(leftChar)) {
          matches--;
        } else if (currentMap.get(leftChar) === anagramMap.get(leftChar) + 1) {
          matches++;
        }
      }

      let freq = currentMap.get(leftChar);
      freq === 1
        ? currentMap.delete(leftChar)
        : currentMap.set(leftChar, freq - 1);

      i++;
    }
  }

  return result;
};

console.log(findAnagrams("abab", "ab"));
console.log(findAnagrams("cbaebabacd", "abc"));
