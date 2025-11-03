function prevSmallerElement(arr = []) {
  let vector = [];
  let stack = [];
  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];
    while (stack.length && stack[stack.length - 1] > num) stack.pop();
    vector.push(stack.length ? stack[stack.length - 1] : -1);
    stack.push(num);
  }
  return vector;
}

console.log(prevSmallerElement([4, 5, 2, 10, 8])); // -1, 4, -1, 2, 2
