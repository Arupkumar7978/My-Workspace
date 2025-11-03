// I/P: abbcccddddeea
// O/P: 1a2b3c4d2e1a

function encodeString(str) {
  (max = 1), (result = "");
  for (let i = 1; i < str.length; i++) {
    if (str[i - 1] === str[i]) {
      max++;
    } else {
      result += `${max}${str[i - 1]}`;
      max = 1;
    }
  }
  result += `${max}${str[str.length - 1]}`;
  return result;
}

console.log(encodeString("abbcccddddeea"));
