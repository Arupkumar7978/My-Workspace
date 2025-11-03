function largestOddNumer(num = "") {
  for (let i = num.length - 1; i >= 0; i--) {
    if (parseInt(num[i]) % 2 === 1) {
      return num.substring(0, i + 1);
    }
  }
  return "";
}


function largestOddNumber(num = "") {
  for (let i = num.length - 1; i >= 0; i--) {
    if (parseInt(num[i]) % 2 === 1) {
      return num.substring(0, i + 1);
    }
  }
  return "";
}
console.log("output: ", largestOddNumber("35427"));
console.log("output: ", largestOddNumber("52"));
console.log("output: ", largestOddNumber("4216"));
