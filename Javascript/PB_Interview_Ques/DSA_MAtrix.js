//Q.Given a Matrix, print the given matrix in spiral order.

// Output: 1, 2, 3, 6, 9, 8, 7, 4, 5.

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

var missingNumber = function (nums) {
  let n = nums.length + 1;
  let expectedSum = (n * (n + 1)) / 2;
  let actualSum = nums.reduce((acc, curr) => acc + curr, 0);
  return expectedSum - actualSum;
};

console.log(missingNumber([0, 1]));
