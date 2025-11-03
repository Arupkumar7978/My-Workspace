var reversePrefix = function (word = "", ch = "") {
  let index = -1;
  let stack = [];
  let res = "";

  for (let i = 0; i < word.length; i++) {
    stack.push(word[i]);
    if (word[i] === ch) {
      index = i;
      break;
    }
  }
  if (index === -1) return word;
  while (stack.length) {
    res += stack.pop();
  }
  return res.concat(word.slice(index, word.length));
};

let word = "abcd";
let ch = "z";

console.log(reversePrefix(word, ch));
