var zeroFilledSubarray = function (nums) {
  let count = 0;
  let subArrayCount = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 0) count++;
    else if (nums[i] !== 0 && count > 0) {
      subArrayCount += count * ((count + 1) / 2);
      count = 0;
    }
  }
  if(count > 0){
    subArrayCount += count * ((count + 1) / 2);
  }
  return subArrayCount;
};

console.log(zeroFilledSubarray([0, 0, 0, 2, 0, 0]));
