function rearrange(nums = []) {
  let result = new Int32Array(nums.length);

  let posIndex = 0;
  let negIndex = 1;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 0) {
      result[posIndex] = nums[i];
      posIndex += 2;
    } else {
      result[negIndex] = nums[i];
      negIndex += 2;
    }
  }

  return result;
}



console.log(rearrange([3, 1, -2, -5, 2, -4]));

