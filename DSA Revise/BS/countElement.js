// Given a sorted array of integers, find the number of occurrences of a given target value.
// Given [5, 7, 7, 8, 8, 10] and target value 8;

function findOccurance(arr = [], k = null) {
  function firstIndex() {
    let low = 0;
    let high = arr.length - 1;
    let result = -1;
    while (low <= high) {
      let mid = Math.floor(low + (high - low) / 2);

      if (arr[mid] === k) {
        result = mid;
        high = mid - 1;
      } else if (arr[mid] < k) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    return result;
  }
  function lastIndex() {
    let low = 0;
    let high = arr.length - 1;
    let result = -1;
    while (low <= high) {
      let mid = Math.floor(low + (high - low) / 2);

      if (arr[mid] === k) {
        result = mid;
        low = mid + 1;
      } else if (arr[mid] < k) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    return result;
  }

  let first = firstIndex();
  if (first === -1) return 0;
  let last = lastIndex();
  return last - first + 1;
}

console.log(findOccurance([5, 7, 7, 8, 8, 10], 8));
