const input = [1, 3, 4, 2, 2];

function findDuplicate(arr = []) {
  for (let i = 0; i < arr.length; i++) {
    const value = Math.abs(arr[i]);

    if (arr[value] > 0) {
      arr[i] = -;
    } else return value;
  }

  return -1;
}

console.log(findDuplicate(input));
