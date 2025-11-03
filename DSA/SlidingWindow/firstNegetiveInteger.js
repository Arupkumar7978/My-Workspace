// find first negetive integer in every window of size k

function findNegetive(nums, k) {
  let i = 0;
  let j = 0;
  let n = nums.length;

  const negetiveNums = [];
  const resultVector = [];

  while (j < n) {
    let num = nums[j];
    if (num < 0) negetiveNums.push(num);

    if (j - i + 1 === k) {
      if (negetiveNums.length === 0) {
        resultVector.push(0);
      } else {
        resultVector.push(negetiveNums[0]);
        if (negetiveNums[0] === nums[i]) {
          negetiveNums.shift();
        }
      }
      i++;
    }
    j++;
  }
  return resultVector;
}
//   i        j
const arr = [12, -1, -7, 8, -15, 30, 16, 28];
const k = 3;

console.log(findNegetive(arr, k));
