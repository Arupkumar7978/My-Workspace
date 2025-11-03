function findSixStockSpan(arr = []) {
  let stack = [];
  let vector = [];

  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];
    while (stack.length && stack[stack.length - 1][0] <= num) stack.pop();

    if (stack.length === 0) vector.push(i + 1);
    else {
      let nearestGreaterIndex = stack[stack.length - 1][1];
      vector.push(i - nearestGreaterIndex);
    }
    stack.push([num, i]);
  }
  return vector;
}

let Prices = [100, 80, 60, 70, 60, 75, 85];
console.log(findSixStockSpan(Prices)); //Spans = [1, 1, 1, 2, 1, 4, 6];





