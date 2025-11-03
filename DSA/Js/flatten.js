function flattenWithDepth(arr = [], n) {
  let res = [];
  if (n === 0) return arr;
  else {
    return arr.reduce((acc, curr) => {
      if (Array.isArray(curr)) acc.push(flattenWithDepth(curr, n - 1));
      else acc.push(curr);
      return acc;
    }, res);
  }
}

console.log(flattenWithDepth([1, 2, 3, [4, 5]], 1));
