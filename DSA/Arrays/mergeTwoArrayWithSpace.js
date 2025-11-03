const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [1, 2, 5, 7, 8, 9];

function mergeTwoArrays(arr1, arr2) {
  let left = 1;
  let right = 1;
  let array1 = arr1[0];
  let array2 = arr2[0];

  let sorted = [];

  while (array1 || array2) {
    if (array1 < array2 || array2 === undefined) {
      sorted.push(array1);
      array1 = arr1[left];
      left++;
    } else {
      sorted.push(array2);
      array2 = arr2[right];
      right++;
    }
  }

  return sorted;
}

console.log(mergeTwoArrays(arr1, arr2));
