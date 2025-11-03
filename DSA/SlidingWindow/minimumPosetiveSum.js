function findMinimumSum(nums, l, r) {
  let n = nums.length;
  let ans = Infinity;

  let i = 0; // left pointer
  let windowSum = 0;

  for (let j = 0; j < n; j++) {
    windowSum += nums[j];

    // shrink if window too big
    while (j - i + 1 > r) {
      windowSum -= nums[i];
      i++;
    }

    let windowSize = j - i + 1;

    // check valid windows
    if (windowSize >= l && windowSum > 0) {
      ans = Math.min(ans, windowSum);
    }
  }

  return ans === Infinity ? -1 : ans;
}
console.log(findMinimumSum([17, 13], 1, 2));     // 13
console.log(findMinimumSum([2, -1, 3, -2, 4], 2, 3)); 
// example → valid answer depending on sums
console.log(findMinimumSum([-5, -2, -3], 1, 3)); // -1 (no positive sum)


