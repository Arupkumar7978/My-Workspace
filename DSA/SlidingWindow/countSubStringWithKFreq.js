var numberOfSubstrings = function (s, k) {
  let i = 0;
  let freqMap = new Map();
  let validWindowCount = 0;

  for (let j = 0; j < s.length; j++) {
    let c = s[j];
    let freq = freqMap.has(c) ? freqMap.get(c) + 1 : 1;
    if (freq === k) validWindowCount++;
    freqMap.set(c, freq);
  }
};

console.log(numberOfSubstrings("abacb", 2));
