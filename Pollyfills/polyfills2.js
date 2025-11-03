Function.prototype.myCall = function myCall(obj, ...args) {
  obj.fn = this;
  return obj.fn(...args);
};

Function.prototype.myApply = function myApply(obj, ...args) {
  if (!Array.isArray(args)) throw new Error("Second argument must be an array");
  obj.fn = this;
  return obj.fn(...args);
};

Function.prototype.myBind = function myBind(obj, ...args) {
  if (!Array.isArray(args)) throw new Error("Second argument must be an array");

  obj.fn = this;

  return function (...newArgs) {
    obj.fn(...args, ...newArgs);
  };
};

const obj = { name: "Arup" };

function printDetails(age, arg2) {
  if (arg2) console.log(arg2);
  console.log(this.name, age);
}

printDetails.myCall(obj, 24);
printDetails.myApply(obj, 24);
const binded = printDetails.myBind(obj, 24);

binded("This is arg2");

Array.prototype.myReduce = function (callback, initialValue) {
  let accumulator = initialValue;
  for (let i = 0; i < this.length; i++) {
    if (accumulator) {
      accumulator = callback(accumulator, this[i], i, this);
    } else accumulator = this[i];
  }
  return accumulator;
};

const arr = [1, 2, 3, 4, 5, 6];

console.log(arr.reduce((acc, curr) => acc + curr, 10 * 2));
console.log(arr.myReduce((acc, curr) => acc + curr, 10 * 2));

function maximunConsequtive(str) {
  let max = 1;
  let tempMax = 1;
  let newStr = "";

  for (let i = 1; i < str.length; i++) {
    if (str[i] === str[i - 1]) {
      tempMax++;
    } else {
      newStr += `${tempMax}${str[i - 1]}`;
      max = Math.max(tempMax, max);
      tempMax = 1;
    }
  }
  max = Math.max(tempMax, max);

  newStr += `${tempMax}${str[str.length - 1]}`;

  return { max, newStr };
}

console.log(maximunConsequtive("abbcccddddeeeeedcba"));

function reverserWords(str) {
  return str
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
}

console.log(reverserWords("Hello World !"));

function findDuplicateOccurance(arr) {
  const map = new Map();

  arr.forEach((num) => {
    map.set(num, (map.get(num) || 0) + 1);
  });

  for (let [key, value] of map.entries()) {
    if (value > 1) console.log(`${key} - ${value} times`);
  }
}

console.log(
  findDuplicateOccurance([1, 2, 3, 4, 4, 1, 2, 3, 4, 5, 6, 7, 8, 5, 9])
);
