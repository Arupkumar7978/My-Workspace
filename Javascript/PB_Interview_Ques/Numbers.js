//  Code 19: To find a first pair whose sum is zero
// Input : [-5,-4,-3,-2,-1,0,1,2,3,4,5]

var twoSum = function (nums, target) {
  const map = new Map();
  const answers = [];
  nums.forEach((num, index) => {
    if (map.has(target - num)) {
      answers[0] = map.get(target - num);
      answers[1] = index;
    } else map.set(num, index);
  });
  return answers;
};

console.log(twoSum([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], 0));

// 3. find the missing number in an array;

function findMissingNumber(arr = []) {
  const n = arr.length + 1; //(because 1 element is missing)

  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = arr.reduce((acc, curr) => acc + curr);

  return expectedSum - actualSum;
}

function firstDuplicate() {
  let arr = [1, 2, 3, 5, 5];
  const seen = new Set();
  for (let i = 0; i < arr.length; i++) {
    if (!seen.has(arr[i])) seen.add(arr[i]);
    else {
      return arr[i];
    }
  }
}
// console.log(firstDuplicate());

const flatten = (arr) =>
  arr.reduce(
    (acc, curr) => acc.concat(Array.isArray(curr) ? flatten(curr) : curr),
    []
  );

// console.log(flatten([1, 2, [3, 4, [5, 6, 7], [8], [9, 10]]]));

let max = 0;

function findMaxInNestedArrays(arr) {
  return arr.reduce((acc, curr) => {
    let element = null;
    if (Array.isArray(curr)) {
      element = findMaxInNestedArrays(curr);
      max = Math.max(max, ...element);
    } else {
      if (!element) element = curr;
      max = Math.max(max, element);
    }
    return acc.concat(element);
  }, []);
}

// console.log(findMaxInNestedArrays([1, 2, [3, 4, [5, 6, 7], [8], [9, 10]]]));

const nums = [100, 4, 200, 1, 3, 2];

// function findTheLongestconsecutiveSequence(nums = []) {
//   const hashSet = new Set();

//   for (let i = 0; i < nums.length; i++) {
//     hashSet.add(nums[i]);
//   }

//   for()
// }

console.log(findTheLongestconsecutiveSequence(nums));
