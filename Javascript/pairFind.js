// input1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// input2 = 10;
// output = [
//   [4, 6],
//   [3, 7],
//   [2, 8],
//   [1, 9],
// ];

//  Follow up duplicate can be there [1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 9];

function findPairs(arr, target) {
  const map = new Map();
  const seen = new Set();
  const pairs = [];

  arr.forEach((num) => {
    const secondNum = target - num;
    if (map.has(secondNum) && !seen.has(secondNum)) {
      if (map.get(secondNum) === 1) seen.add(secondNum);
      pairs.push([num, secondNum]);
    } else {
      map.set(num, map.get(num) || 1);
    }
  });
  return pairs;
}

console.log(findPairs([1, 2, 3, 4, 5, 6, 7, 8, 9], 10));
