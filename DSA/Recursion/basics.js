function printName(name, count) {
  if (count === 0) return;
  console.log(name + " : " + count);

  return printName(name, count - 1);
}

// printName("Arup", 5);

function printNtoOne(n) {
  if (n < 1) return;
  console.log(n);
  return printNtoOne(n - 1);
}

// printNtoOne(5);

function printOneToN(start, n) {
  if (start > n) return;
  console.log(start);
  return printOneToN(start + 1, n);
}

// printOneToN(1, 10);

function printOneToNRecursive(n) {
  if (n < 1) return;
  console.log(n);
  printOneToNRecursive(n - 1);
}

function printNToOneRecursive(n) {
  if (n < 1) return;
  printNToOneRecursive(n - 1);
  console.log(n);
}

// printNToOneRecursive(3);

function NSum(n) {
  if (n < 1) return 0;

  return n + NSum(n - 1);
}

// console.log(NSum(3));

function sum(n, carry = 0) {
  if (n < 1) return carry;
  return sum(n - 1, carry + n);
}

// console.log(sum(3));

function factorialN(n) {
  if (n === 1) return 1;

  return n * factorialN(n - 1);
}

// console.log(factorialN(3));
// console.log(factorialN(4));
// console.log(factorialN(5));

function factorialN2(n, prod = 1) {
  if (n === 1) return prod;

  return n * factorialN(n - 1, prod * n);
}

// console.log(factorialN2(3));
// console.log(factorialN2(4));
// console.log(factorialN2(5));

function reverse(arr, l, r) {
  if (l >= r) return arr;

  [arr[l], arr[r]] = [arr[r], arr[l]]; // swap
  return reverse(arr, l + 1, r - 1);
}

function reverseArray(arr = []) {
  return reverse(arr, 0, arr.length - 1);
}

console.log(reverseArray([1, 2, 3, 4, 5]));

function check(s, i) {
  if (i >= s.length / 2) return true;

  if (s[i] !== s[s.length - 1 - i]) return false;
  return check(s, i + 1);
}

function isPalindrome(str) {
  return check(str, 0); // aba
}

console.log(isPalindrome("aba"));
console.log(isPalindrome("madam"));
console.log(isPalindrome("arup"));
console.log(isPalindrome("racecar"));
