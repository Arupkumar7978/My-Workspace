function findMaxInWindowOfK(arr = [], k) {
  let dequeue = [];
  let result = [];
  let i = 0;
  for (let j = 0; j < arr.length; j++) {
    let num = arr[j];
    let windowSize = j - i + 1;

    while (dequeue.length && arr[dequeue[0]] < num) dequeue.pop();

    dequeue.push(j);

    if (windowSize === k) {
      result.push(arr[dequeue[0]]);
      if (dequeue[0] === i) dequeue.shift();
      i++;
    }
  }
  return result;
}

console.log(findMaxInWindowOfK([1, 3, -1, -3, 5, 3, 6, 7], 3));
