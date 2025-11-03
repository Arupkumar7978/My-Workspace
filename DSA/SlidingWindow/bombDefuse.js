var decrypt = function (code = [], k) {
  let n = code.length;
  if (k === 0) return Array.from({ length: code.length }).fill(0);

  const res = Array.from({ length: code.length }, () => 0);
  code = code.concat(code);

  if (k > 0) {
    let sum = 0;
    for (let i = 1; i <= k; i++) {
      sum += code[i];
    }
    res[0] = sum;
    for (let i = 1; i < n; i++) {
      sum -= code[i];
      sum += code[i + k];
      res[i] = sum;
    }
  }

  if (k < 0) {
  }

  return res;
};

console.log(decrypt([2, 4, 9, 3], -2));

// [2,4,9,3,2,4,9,3]
// [12,]
