function findRightMax(heights = []) {
  let max = heights[0];
  let res = [];
  for (let i = 0; i < heights.length; i++) {
    let currMax = Math.max(max, heights[i]);
    max = currMax;
    res[i] = currMax;
  }
  return res;
}

function findLeftMax(heights = []) {
  let res = [];
  let max = heights[heights.length - 1];
  for (let i = heights.length - 1; i >= 0; i--) {
    let currMax = Math.max(max, heights[i]);
    max = currMax;
    res[i] = currMax;
  }
  return res;
}

function trap(heights = []) {
  let leftMax = findLeftMax(heights);
  let rightMax = findRightMax(heights);
  let sum = 0;
  for (let i = 0; i < rightMax.length; i++) {
    let space = Math.min(leftMax[i], rightMax[i]) - heights[i];
    sum += space;
  }
  return sum;
}

console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]));
console.log(trap([4, 2, 0, 3, 2, 5]));
