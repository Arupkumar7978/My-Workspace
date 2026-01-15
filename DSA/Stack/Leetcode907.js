// Sum of Subarray Minimums

var sumSubarrayMins = function (arr = []) {
  let stack1 = [];
  let stack2 = [];

  let left = [];
  let right = [];

  // Find stack1
  for (let i = 0; i < arr.length; i++) {
    while (stack1.length && arr[stack1[stack1.length - 1]] > arr[i]) {
      stack1.pop();
    }
    left[i] = stack1.length === 0 ? i + 1 :i - stack1[stack1.length - 1];
    stack1.push(i);
  }
  // Find stack2
  for (let i = arr.length - 1; i >= 0; i--) {
    while (stack2.length && arr[stack2[stack2.length - 1]] < arr[i]) {
      stack2.pop();
    }
    right[i] = stack2.length === 0 ? arr.length - i : stack2[stack2.length - 1] - i;
    stack2.push(i);
  }

  let ans = 0;
  let MOD = 1e9 + 7;

  for (let i = 0; i < arr.length; i++) {
    ans = (ans + arr[i] * left[i] * right[i]) % MOD;
  }
  return ans;
};

console.log(sumSubarrayMins([3, 1, 2, 4]));
