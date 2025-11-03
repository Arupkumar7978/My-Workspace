// Given an sorted array A of size N. Find number of elements which are less than or equal to B.

// Input 1:
//  A = [1, 3, 4, 4, 6]
//  B = 4
// Output: 4

// Input 2:
//  A = [1, 2, 5, 5]
//  B = 3
// Output: 2

function countLessOrEqual(arr = [], k = 0) {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    let mid = Math.floor(low + (high - low) / 2);

    if (arr[mid] <= k) {
      low = mid + 1;
    } else high = mid - 1;
  }
  return low;
}

console.log(countLessOrEqual([1, 3, 4, 4, 6], 4));
console.log(countLessOrEqual([1, 2, 5, 5], 3));
