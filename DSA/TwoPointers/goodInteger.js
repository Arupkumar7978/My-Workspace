function goodInteger(num = "") {
  let max = "";

  for (let i = 2; i < num.length; i++) {
    if (num[i - 1] === num[i] && num[i] === num[i - 2]) {
      let subStr = num[i].repeat(3);
      if (subStr > max) max = subStr;
    }
  }
  return max;
}

console.log(goodInteger("6777133339"));
