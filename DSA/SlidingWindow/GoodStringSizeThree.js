function findGoodString(str = "") {
  let i = 0;

  const map = new Map();
  let count = 0;

  for (let j = 0; j < str.length; j++) {
    map.set(str[j], (map.get(str[j]) || 0) + 1);
    let windowSize = j - i + 1;

    if (windowSize === 3) {
      if (map.size === 3) count++;
      const s = str[i];
      if (map.has(s)) {
        const freq = map.get(s);
        if (freq === 1) map.delete(s);
        else map.set(s, freq - 1);
      }
      i++;
    }
  }
  return count;
}

let s = "xyzzaz";

console.log(findGoodString(s));
console.log(findGoodString("aababcabc"));
