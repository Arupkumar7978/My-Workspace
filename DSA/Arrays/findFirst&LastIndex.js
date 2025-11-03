// Input : [5,7,7,8,8,10]
// Output: [3,4]

const { useEffect, useRef } = require("react");

function getElementStartAndEndIndex(arr = [], element) {
  let first = -1;
  let last = -1;

  if (!arr.length) return [first, last];

  for (let j = 0; j < arr.length; j++) {
    if (element === arr[j]) {
      if (first === -1) {
        first = j;
        last = j;
      } else last = j;
    }
  }

  return [first, last];
}

// console.log(getElementStartAndEndIndex([5, 7, 7, 8, 8, 10], 8));
// console.log(getElementStartAndEndIndex([5, 7, 7, 8, 8, 10], 6));

function runBinary(arr, element, isFirstIndex = true) {
  let left = 0;
  let right = arr.length - 1;

  let elementIndex = -1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === element) {
      elementIndex = mid;
      if (isFirstIndex) {
        right = mid - 1;
      } else left = mid + 1;
    } else if (arr[mid] < element) {
      left = mid + 1;
    } else right = mid - 1;
  }
  return elementIndex;
}

function doBinarySearch(arr = [], element) {
  if (!arr.length) return [-1, -1];

  let firstIndex = runBinary(arr, element);
  let lastIndex = runBinary(arr, element, false);

  return [firstIndex, lastIndex];
}

console.log(doBinarySearch([5, 7, 7, 8, 8, 10], 8));
