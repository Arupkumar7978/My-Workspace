const str1 = "same";
const str2 = "same";

let common = "";

for (let i = 0; i < str1.length; i++) {
  if (str1[i] === str2[i]) common += str1[i];
  else break;
}

// console.log(common);

const strArr = ["interview", "interrupt", "integrate", "integral"];

function findCommonPrefix(str = []) {
  let prefix = str[0] || ""; // flower

  for (let i = 1; i < str.length; i++) {
    let currStr = str[i]; // fly
    let j = 0;
    while (
      j < currStr.length &&
      j < prefix.length &&
      prefix[j] === currStr[j]
    ) {
      j++;
    }
    prefix = prefix.slice(0, j);
    if (prefix === "") break;
  }

  return prefix;
}

console.log(findCommonPrefix(strArr));
