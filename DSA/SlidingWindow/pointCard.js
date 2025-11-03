function maximizePoints(cards, k) {
  let maxPoint = -Infinity;
  let point = 0;

  for (let i = 0; i < k; i++) {
    point += cards[i];
  }
  maxPoint = Math.max(point, maxPoint);

  if (k === cards.length) return maxPoint;

  let end = cards.length - 1;

  for (let i = k - 1; i >= 0; i--) {
    point -= cards[i];
    point += cards[end--];
    maxPoint = Math.max(point, maxPoint);
  }

  return maxPoint;
}

const cards = [1, 2, 3, 4, 5, 6, 1];
const k = 3;

console.log(maximizePoints(cards, k));

// Total sum - minimum subArray of length n - k

function findMinimumSum(nums, k) {
  let minSum = Infinity;
  let sum = 0;

  let i = 0;

  for (let j = 0; j < nums.length; j++) {
    sum += nums[j];

    if (j - i + 1 === k) {
      minSum = Math.min(minSum, sum);
      sum -= nums[i];
      i++;
    }
  }

  return minSum;
}

function findPointCards(nums, k) {
  let totalSum = nums.reduce((acc, curr) => acc + curr, 0);
  if(nums.length === k) return totalSum;
  let minimumSum = findMinimumSum(nums, nums.length - k);
  return totalSum - minimumSum;
}

// console.log(findPointCards(cards, k));
