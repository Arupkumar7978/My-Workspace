function asteroidCollision(arr = []) {
  let stack = [];

  for (let i = 0; i < arr.length; i++) {
    let alive = true;
    if (stack[stack.length - 1] > 0 && arr[i] < 0 && alive) {
      while (
        stack.length &&
        (Math.abs(stack[stack.length - 1]) === Math.abs(arr[i]) ||
          Math.abs(stack[stack.length - 1]) < Math.abs(arr[i]))
      ) {
        if (Math.abs(stack[stack.length - 1]) === Math.abs(arr[i])) {
          alive = false;
        }
        stack.pop();
      }
      if (alive && Math.abs(stack[stack.length - 1]) > Math.abs(arr[i])) {
        alive = false;
        continue;
      }
    }
    if (alive) stack.push(arr[i]);
  }
  return stack;
}

console.log(asteroidCollision([3, 5, -6, 2, -1, 4]));
console.log(asteroidCollision([5,10,-5]));
console.log(asteroidCollision([8, -8]));
