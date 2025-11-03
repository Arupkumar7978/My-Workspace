function findMinimumSum(nums, k) {
  let minSum = Infinity;
  let sum = 0;

  let i = 0;

  for (let j = 0; j < nums.length; j++) {
    sum += nums[j];

    if (j - i + 1 === k) {
      minSum = Math.min(minSum, sum);
      sum -= nums[i];
      i++;
    }
  }

  return minSum;
}

module.export =  0 ;
