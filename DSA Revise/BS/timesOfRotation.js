function timesRotated(arr = []) {
  let low = 0;
  let high = arr.length - 1;

  while (low < high) {
    if (arr[low] < arr[high]) return low;
    let mid = low + Math.floor((high - low) / 2);

    if (arr[low] <= arr[mid]) {
      low = mid + 1;
    } else high = mid;
  }

  return low;
}

console.log(timesRotated([4, 5, 6, 7, 8, 1, 2]));
