// Given 2 arrays that are sorted [0,3,4,31] and [4,6,30].
// Merge them and sort [0,3,4,4,6,30,31] ?

function mergeArray(arr1, arr2) {
  let firstArrayElement = arr1[0];
  let secondArrayElement = arr2[0];
  const sorted = [];

  let pointer1 = 1;
  let pointer2 = 1;

  while (firstArrayElement || secondArrayElement) {
    if (
      firstArrayElement < secondArrayElement ||
      secondArrayElement === undefined
    ) {
      sorted.push(firstArrayElement);
      firstArrayElement = arr1[pointer1++];
    } else {
      sorted.push(secondArrayElement);
      secondArrayElement = arr2[pointer2++];
    }
  }
  return sorted;
}

const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [1, 2, 5, 7, 8, 9];

console.log(mergeArray(arr1, arr2));  
