function findFirstOccurrence(s1, s2) {
  let j = 0;
  let index = -1;
  for (let i = 0; i < s1.length; i++) {
    if (s1[i] === s2[j]) {
      if (index === -1) index = i;
      j++;
      if (j === s2.length) return index;
    } else {
      if (j > 0) {
        i = index;
        j = 0;
        index = -1;
      }
    }
  }

  return -1;
}

console.log(findFirstOccurrence("mississippi", "issip")); // 4
