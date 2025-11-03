var numberOfSubarrays = function (nums, k) {
  function atMostK(k) {
    let i = 0;
    let oddCount = 0;
    let maxCount = 0;

    for (let j = 0; j < nums.length; j++) {
      let n = nums[j];
      if (n % 2 !== 0) oddCount++;

      while (oddCount > k) {
        let leftChar = nums[i];
        let isOdd = leftChar % 2 !== 0;
        if (isOdd) oddCount--;
        i++;
      }
      maxCount += j - i + 1;
    }
    return maxCount;
  }
  return atMostK(k) - atMostK(k - 1);
};

let nums = [2, 2, 2, 1, 2, 2, 1, 2, 2, 2];
let k = 2;

console.log(numberOfSubarrays(nums, k));
