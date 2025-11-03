var prevGreaterElement = function (nums1) {
  let vector = [];
  let stack = [];

  let n = nums1.length;

  for (let i = 0; i < n; i++) {
    let n = nums1[i];
    
    while (stack.length && stack[stack.length - 1] < n) stack.pop();
    if (stack.length === 0) vector.push(-1);
    else vector.push(stack[stack.length - 1]);

    stack.push(n);
  }
  return vector;
};

console.log(prevGreaterElement([1, 3, 2, 4])); // -1 , -1 , 3 , -1
console.log(prevGreaterElement([100, 80, 60, 70, 60, 75, 85])); 

