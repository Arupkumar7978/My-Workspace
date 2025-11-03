// Maximum Sum Subarray of size K
function findSubArray(array, k) {
  let maxSum = -Infinity;
  let windowSum = 0;

  let i = 0;
  for (let j = 0; j < array.length; j++) {
    windowSum += array[j];
    let windowSize = j - i + 1;

    if (windowSize >= k) {
      maxSum = Math.max(windowSum, maxSum);
      windowSum -= array[i];
      i++;
    }
  }
  return maxSum;
}

const arr = [2, 1, 5, 1, 3, 2];
const k = 3;

console.log(findSubArray(arr, k));
