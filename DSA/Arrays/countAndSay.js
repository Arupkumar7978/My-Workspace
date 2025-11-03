function findTermAndSequence(term) {
  let count = 1;
  let newTerm = "";

  for (let i = 1; i < term.length; i++) {
    if (term[i - 1] === term[i]) {
      count++;
    } else {
      newTerm += `${count}${term[i - 1]}`;
      count = 1;
    }
  }
  newTerm += `${count}${term[term.length - 1]}`;

  return newTerm;
}

function countAndSay(n) {
  let startTerm = "1";

  if (n === 1) return startTerm;
  for (let i = 2; i <= n; i++) {
    startTerm = findTermAndSequence(startTerm);
  }
  return startTerm;
}

console.log(countAndSay(4));
