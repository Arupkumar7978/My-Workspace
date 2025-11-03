// NSL
function findLeftBoundries(heights) {
  let stack = [];
  let res = [];

  for (let i = 0; i < heights.length; i++) {
    while (stack.length && heights[stack[stack.length - 1]] >= heights[i]) {
      stack.pop();
    }
    res[i] = stack.length === 0 ? -1 : stack[stack.length - 1];
    stack.push(i);
  }
  return res;
}
// NSR
function findRightBoundries(heights = []) {
  let indexs = [];
  let stack = [];

  for (let i = heights.length - 1; i >= 0; i--) {
    while (stack.length && heights[stack[stack.length - 1]] >= heights[i]) {
      stack.pop();
    }
    indexs[i] = stack.length === 0 ? heights.length : stack[stack.length - 1];
    stack.push(i);
  }
  return indexs;
}

function findArea(heights) {
  let left = findLeftBoundries(heights);
  let right = findRightBoundries(heights);
  let maxArea = 0;
  for (let i = 0; i < right.length; i++) {
    let width = right[i] - left[i] - 1;
    let area = heights[i] * width;
    maxArea = Math.max(maxArea, area);
  }
  return maxArea;
}

function maximalRectangle(matrix = [[]]) {
  let heights = Array.from({ length: matrix[0].length }, () => 0);
  let maxArea = 0;

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      let num = matrix[row][col];
      heights[col] = num === "1" ? heights[col] + 1 : 0;
    }
    let area = findArea(heights);
    maxArea = Math.max(area, maxArea);
  }
  return maxArea;
}

console.log(
  maximalRectangle([
    ["1", "0", "1", "0", "0"],
    ["1", "0", "1", "1", "1"],
    ["1", "1", "1", "1", "1"],
    ["1", "0", "0", "1", "0"],
  ])
);
console.log(maximalRectangle([["1"]]));
console.log(maximalRectangle([["0"]]));
