// reverseWords("ChatGPT is awesome"); //"awesome is ChatGPT"

function reverseWords(str) {
  let reversedString = "";

  const splitedArray = str.split(" ");

  for (let i = splitedArray.length - 1; i >= 0; i--) {
    reversedString = reversedString.concat(splitedArray[i] + " ");
  }
  return reversedString;
}

// console.log(reverseWords("ChatGPT is awesome ."));

let max = 0;
function flattenArray(arr) {
  return arr.reduce((acc, curr) => {
    let element = null;
    if (Array.isArray(curr)) {
      element = flattenArray(curr);
      max = Math.max(...element, max);
    } else {
      if (!element) element = curr;
      max = Math.max(element, max);
    }
    return acc.concat(element);
  }, []);
}

console.log(flattenArray([1, 2, [3, 4, [5, 6, [7]]], 100]));
console.log("Max", max);
