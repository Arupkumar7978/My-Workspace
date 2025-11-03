function isPresent(nums, target) {
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    let mid = low + Math.floor((high - low) / 2);
    let midElement = nums[mid];

    if (midElement === target) return mid;
    else if (nums[low] === midElement && midElement === nums[high]) {
      low++;
      high--;
    } else if (nums[low] <= midElement) {
      if (nums[low] <= target && target <= midElement) {
        high = mid - 1;
      } else low = mid + 1;
    } else if (nums[mid] <= target && target <= nums[high]) {
      low = mid + 1;
    }
  }
  return -1;
}

console.log(isPresent([1, 1, 1, 1, 2, 1, 1], 2));
console.log(isPresent([2, 5, 6, 0, 0, 1, 2], 0));
console.log(isPresent([2, 5, 6, 0, 0, 1, 2], 3));
console.log(isPresent([2, 5, 6, 0, 0, 1, 2], 5));
console.log(isPresent([2, 5, 6, 0, 0, 1, 2], 1));
console.log(isPresent([2, 5, 6, 0, 0, 1, 2], 2));
