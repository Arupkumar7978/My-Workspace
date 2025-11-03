// Largest Rectangle in Histogram
// Input: heights = [2,1,5,6,2,3]
// Output: 10

/*
Left = NSL
Right = NSR
Width = NSR[i] - NSL[i] - 1
Area = heights[i] * Width[i] , maintain the maxValue and keep updating the maxArea
*/

// Nearest small left
function findLeftBorders(bars = []) {
  let indexs = [];
  let stack = [];

  for (let i = 0; i < bars.length; i++) {
    while (stack.length && bars[stack[stack.length - 1]] >= bars[i]) {
      stack.pop();
    }
    indexs[i] = stack.length === 0 ? -1 : stack[stack.length - 1];
    stack.push(i);
  }
  return indexs;
}
// Nearest small right
function findRightBorders(bars = []) {
  let indexs = [];
  let stack = [];

  for (let i = bars.length - 1; i >= 0; i--) {
    while (stack.length && bars[stack[stack.length - 1]] >= bars[i]) {
      stack.pop();
    }
    indexs[i] = stack.length === 0 ? bars.length : stack[stack.length - 1];
    stack.push(i);
  }
  return indexs;
}

function findLargestRectangleArea(heights) {
  let right = findRightBorders(heights);
  let left = findLeftBorders(heights);
  let area = 0;
  for (let i = 0; i < right.length; i++) {
    let width = right[i] - left[i] - 1;
    let currArea = width * heights[i];
    area = Math.max(area, currArea);
  }
  return area;
}

console.log(findLargestRectangleArea([2, 1, 5, 6, 2, 3]));
console.log(findLargestRectangleArea([2, 4]));
