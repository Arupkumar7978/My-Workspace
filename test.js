var maxFreqSum = function (s) {
  let vowelsMap = new Map();
  let consonantMap = new Map();

  for (let c of s) {
    if (["a", "e", "i", "o", "u"].includes(c.toLowerCase())) {
      vowelsMap.set(c, (vowelsMap.get(c) || 0) + 1);
    } else consonantMap.set(c, (consonantMap.get(c) || 0) + 1);
  }

  let highestVowel = Math.max(...vowelsMap.values()) || 0;
  let highestConsonant = Math.max(...consonantMap.values()) || 0;
  return highestVowel + highestConsonant;
};


console.log(maxFreqSum("successes"));
console.log(maxFreqSum("aeiaeia"));
