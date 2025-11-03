let matrix = [
  [0, 0, 0, 1, 1, 1],
  [0, 0, 0, 0, 1, 1],
  [0, 0, 0, 0, 0, 1],
  [0, 1, 1, 1, 1, 1],
];

function getCount(arr = []) {
  let low = 0;
  let high = arr.length - 1;
  let startIndex = -1;
  while (low <= high) {
    let mid = low + Math.floor((high - low) / 2);

    if (arr[mid] === 1) {
      startIndex = mid;
      high = mid - 1;
    } else low = mid + 1;
  }
  if (startIndex === -1) return 0;
  return arr.length - startIndex;
}

function findRow(matrix = [[]]) {
  let row = -1;
  let maxCount = -1;
  for (let i = 0; i < matrix.length; i++) {
    let count = getCount(matrix[i]);
    if (count > maxCount) {
      maxCount = count;
      row = i;
    }
  }
  return row;
}

console.log(findRow(matrix));
