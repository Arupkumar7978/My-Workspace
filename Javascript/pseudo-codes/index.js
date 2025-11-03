// 6. Question: What will be the output of the following code?
for (var i = 1; i < 5; i++) {
  setTimeout(function () {
    console.log(i);
  }, i * 1000);
}
// Answer: 6 6 6 6 6

// 6. Question: What will be the output of the following code?
for (var i = 1; i <= 5; i++) {
  (function (i) {
    setTimeout(function () {
      console.log(i);
    }, 1000);
  })(i);
}
// Answer: 1 2 3 4 5

/* 8. How to empty an array in javascript?
  1. array=[]
  2. array.length=0
  3. array.splice(0, arr.length)
  4. while(array.length){
    array.pop()
    } 
    
*/

//  How would you check if a number is a integer or decimal? --> number % 1 === 0 //true
