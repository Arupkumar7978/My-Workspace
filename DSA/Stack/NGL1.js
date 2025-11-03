function NGL(nums) {
  let stack = [];
  let vector = [];

  for (let i = 0; i < nums.length; i++) {
    let num = nums[i];

    while (stack.length && stack[stack.length - 1][0] <= num) stack.pop();

    if (stack.length === 0) vector.push(i + 1);
    else {
      let span = i - stack[stack.length - 1][1];
      vector.push(span);
    }
    stack.push([num, i]);
  }
  return vector;
}

let Prices = [100, 80, 60, 70, 60, 75, 85]; // -1 , 100 , 80 , 80 , 70 , 80 , 100

console.log(NGL(Prices));
