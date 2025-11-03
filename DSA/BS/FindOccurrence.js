var searchRange = function (nums, target) {
  let low = 0;
  let high = nums.length - 1;
  let targetIndexs = [-1, -1];

  while (low <= high) {
    let mid = low + Math.floor((high - low) / 2);
    let midElement = nums[mid];
    if (midElement >= target) {
      if (midElement === target) targetIndexs[0] = mid;
      high = mid - 1;
    } else low = mid + 1;
  }
  low = 0;
  high = nums.length - 1;
  while (low <= high) {
    let mid = low + Math.floor((high - low) / 2);
    let midElement = nums[mid];
    if (midElement <= target) {
      if (midElement === target) targetIndexs[1] = mid;
      low = mid + 1;
    } else high = mid - 1;
  }
  return targetIndexs;
};

let nums = [5, 7, 7, 8, 8, 10];
let target = 8;

console.log(searchRange(nums, target));
