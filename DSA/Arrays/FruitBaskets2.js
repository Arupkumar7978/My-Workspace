/*

find the first basket 

     check if that basket is used before or not 
        if used does it contains same fruitType

*/

var numOfUnplacedFruits = function (fruits, baskets) {
  const used = new Set();
  let count = 0;

  fruits.forEach((quantity, i) => {
    let found = false;
    for (let j = 0; j < baskets.length; j++) {
      let capacity = baskets[j];
      let usedBefore = used.has(j); // yes or no

      if (capacity >= quantity && !usedBefore) {
        used.add(j);
        found = true;
        break;
      }
    }
    if (!found) count++;
  });
  return count;
};

const x = [4, 2, 5];
const y = [5, 5, 4];

console.log(numOfUnplacedFruits(x, y));
