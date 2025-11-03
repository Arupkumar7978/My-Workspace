function moveZeros(arr = []) {
  let zeroThIndex = arr.findIndex((n) => n === 0);

  if (zeroThIndex === -1) return arr;

  for (let i = zeroThIndex + 1; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[zeroThIndex] = arr[i];
      arr[i] = 0;
      zeroThIndex++;
    }
  }
  return arr;
}

console.log(moveZeros([10, 1, 2, 0, 0, 3, 0, 4, 5, 6, 0]));
