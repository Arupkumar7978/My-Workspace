var filter = function (arr, fn) {
  let res = [];

  for (let i = 0; i < arr.length; i++) {
    let response = fn(arr[i], i);
    if (Boolean(response)) res.push(arr[i]);
  }
  return res;
};

function firstIndex(n, i) {
  return i === 0;
}

let num = [1, 2, 3];

console.log(filter(num, firstIndex));


