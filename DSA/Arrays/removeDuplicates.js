function removeDuplicates(arr = []) {
  let j = 1;
  let i = 0;

  while (j < arr.length) {
    if (arr[i] !== arr[j]) {
      i++;
      arr[i] = arr[j];
      j++;
    } else j++;
  }
  return i + 1;
}

// console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));

function removeDuplicate(arr = []) {
  let left = 0;
  for (let right = 1; right < arr.length; right++) {
    if (arr[left] !== arr[right]) {
      left++;
      arr[left] = arr[right];
    }
  }
  return { arr: arr.slice(0, left + 1), length: left + 1 };
}
//  l  r
console.log(removeDuplicate([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));

/*
[0,1,1,2]

li= 1 --> 1
ri = 2  --> 1   

*/
