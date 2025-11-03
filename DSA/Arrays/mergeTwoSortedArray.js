let nums1 = [0];
let nums2 = [1];

function mergeTwoSortedArray(nums1, n, nums2, m) {
  let i = n - 1; // 2
  let j = m - 1; // 2
  let k = m + n - 1; // 5

  while (j >= 0) {
    if (nums1[i] < nums2[j]) {
      nums1[k] = nums2[j];
      j--;
      k--;
    } else {
      nums1[k] = nums1[i];
      i--;
      k--;
    }
  }
  return nums1;
}

console.log(mergeTwoSortedArray(nums1, 0, nums2, 1));


//