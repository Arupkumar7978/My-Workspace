function prevSmall(A) {
  let stack = [];
  let res = [];

  for (let i = 0; i < A.length; i++) {
    while (stack.length && stack[stack.length - 1] >= A[i]) {
      stack.pop();
    }
    res.push(stack.length === 0 ? -1 : stack[stack.length - 1]);
    stack.push(A[i]);
  }
  return res;
}


console.log(prevSmall([34, 35, 27, 42, 5, 28, 39, 20, 28]));
