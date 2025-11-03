function findMin(arr = []) {
  let low = 0;
  let high = arr.length - 1;

  while (low < high) {
    if (arr[low] < arr[high]) return arr[low];
    let mid = low + Math.floor((high - low) / 2);

    if (arr[low] <= arr[mid]) {
      low = mid + 1;
    } else high = mid;
  }

  return arr[low];
}

console.log(findMin([4, 5, 6, 7, 0, 1, 2]));
