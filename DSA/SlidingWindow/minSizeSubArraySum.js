var minSubArrayLen = function (target, nums) {
  let i = 0;
  let windowSum = 0;
  let minLength = Infinity;

  for (let j = 0; j < nums.length; j++) {
    windowSum += nums[j];

    while (windowSum >= target) {
      minLength = Math.min(minLength, j - i + 1);
      windowSum -= nums[i];
      i++;
    }
  }
  return minLength === Infinity ? 0 : minLength;
};

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]));
console.log(minSubArrayLen(4, [1, 4, 4]));
