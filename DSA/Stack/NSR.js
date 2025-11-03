function nearestSmallerToRight(arr = []) {
  let vector = [];
  let stack = [];
  let n = arr.length - 1;
  for (let i = arr.length - 1; i >= 0; i--) {
    let num = arr[i];
    while (stack.length && stack[stack.length - 1] > num) stack.pop();
    vector[n--] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(num);
  }
  return vector;
}

console.log(nearestSmallerToRight([4, 5, 2, 10, 8])); // 2 , 2 , -1 , 8 , -1
