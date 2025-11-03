var nextGreaterElement = function (nums1, nums2) {
  let map = new Map();
  let stack = [];
  let result = [];

  let lastEle = nums2[nums2.length - 1];
  stack.push(lastEle);
  map.set(lastEle, -1);
  for (let i = nums2.length - 2; i >= 0; i--) {
    let num = nums2[i];
    let topElemt = stack[stack.length - 1];
    if (stack.length === 0) {
      map.set(num, -1);
    } else if (stack.length && topElemt < num) {
      while (stack.length && stack[stack.length - 1] < num) {
        stack.pop();
      }
      if (stack.length === 0) {
        map.set(num, -1);
      } else {
        let currGreater = stack[stack.length - 1];
        map.set(num, currGreater);
      }
    } else {
      map.set(num, topElemt);
    }
    stack.push(num);
  }
  for (let n of nums1) {
    let res = map.get(n) || -1;
    result.push(res);
  }
  return result;
};

// console.log(nextGreaterElement([4, 1, 2], [1, 3, 4, 2]));
// console.log(nextGreaterElement([2,4], [1, 2, 3, 4]));
console.log(nextGreaterElement([1, 3, 5, 2, 4], [6, 5, 4, 3, 2, 1, 7]));

// stack [4]
