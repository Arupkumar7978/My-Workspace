function findFloor(arr = [], k) {
  let low = 0;
  let high = arr.length - 1;
  let ans = -1;

  while (low <= high) {
    let mid = low + Math.floor((high - low) / 2);

    if (arr[mid] <= k) {
      ans = arr[mid];
      low = mid + 1;
    } else high = mid - 1;
  }
  return ans;
}

function findCeil(arr, k) {
  let low = 0;
  let high = arr.length - 1;
  let ans = -1;

  while (low <= high) {
    let mid = low + Math.floor((high - low) / 2);

    if (arr[mid] >= k) {
      ans = arr[mid];
      high = mid - 1;
    } else low = mid + 1;
  }
  return ans;
}

console.log(findFloor([3, 4, 4, 7, 8, 10], 5));
console.log(findCeil([3, 4, 4, 7, 8, 10], 5));
