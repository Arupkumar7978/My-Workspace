function findSecondLargest(arr) {
  let largest = -Infinity;
  let secondLargest = -Infinity;
  arr.forEach((num) => {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num < largest) {
      secondLargest = num;
    }
  });
  return { largest, secondLargest };
}

console.log(findSecondLargest([1, 2, 3, 4, 5, 6, 7, 8, 9]));
console.log(findSecondLargest([100, 20, 112, 22]));
