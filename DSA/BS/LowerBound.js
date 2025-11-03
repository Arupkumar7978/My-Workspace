/*
Example 1:
Input Format: N = 4, arr[] = {1,2,2,3}, x = 2
Result: 1
Explanation: Index 1 is the smallest index such that arr[1] >= x.

Example 2:
Input Format: N = 5, arr[] = {3,5,8,15,19}, x = 9
Result: 3
Explanation: Index 3 is the smallest index such that arr[3] >= x.*/

function lowerBound(nums, n, x) {
  let low = 0;
  let high = n - 1;

  let index = n;

  while (low <= high) {
    let mid = low + Math.floor((high - low) / 2);
    let midElement = nums[mid];

    if (midElement >= x) {
      index = mid;
      high = mid - 1;
    } else low = mid + 1;
  }

  return { search: x, index, nearest: nums[index] };
}

console.log(lowerBound([3, 5, 8, 15, 19], 5, 9));
console.log(lowerBound([3, 5, 8, 15, 19], 5, 16));
console.log(lowerBound([3, 5, 8, 15, 19], 5, 20));
console.log(lowerBound([3, 5, 8, 15, 19, 19, 19], 7, 19));
console.log(lowerBound([1, 2, 2, 3], 4, 2));
