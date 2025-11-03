function checkPalindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] === str[right]) {
      left++;
      right--;
    } else return false;
  }
  return true;
}

// console.log(checkPalindrome("racecar"));

function factorial(num) {
  if (num === 0 || num === 1) return num;

  return num * factorial(num - 1);
}

// console.log(factorial(4));

// function findConsecutive(arr, target) {
//   let maxCount = 0;
//   let tempMaxCount = 0;
//   arr.forEach((num) => {
//     if (num === target) {
//       tempMaxCount++;
//     } else {
//       maxCount = Math.max(maxCount, tempMaxCount);
//       tempMaxCount = 0;
//     }
//   });
//   maxCount = Math.max(maxCount, tempMaxCount);
//   return maxCount;
// }

// console.log(findConsecutive([1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], 1));

// leetcode
function findConsecutiveString(str) {
  let maxCount = 1;
  let tempMaxCount = 1;

  for (let i = 1; i < str.length; i++) {
    if (str[i - 1] === str[i]) {
      tempMaxCount++;
    } else {
      maxCount = Math.max(maxCount, tempMaxCount);
      tempMaxCount = 1;
    }
  }
  maxCount = Math.max(maxCount, tempMaxCount);
  return maxCount;
}

console.log(findConsecutiveString("abbcccddddeeeeedcba"));
console.log(findConsecutiveString("leetcode"));
