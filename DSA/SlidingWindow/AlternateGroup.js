function alternateGroups(colors = []) {
  let i = 0;
  colors = colors.concat(colors.slice(0, 2));
  let n = colors.length;
  let count = 0;

  for (let j = 0; j < n; j++) {
    if (j - i + 1 === 3) {
      if (colors[i] === colors[j] && colors[i] !== colors[i + 1]) {
        count++;
      }
      i++;
    }
  }
  return count;
}

console.log(alternateGroups([0, 1, 0, 0, 1]));
console.log(alternateGroups([1, 1, 1]));
