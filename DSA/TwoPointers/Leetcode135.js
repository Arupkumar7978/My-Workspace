var compareVersion = function (version1, version2) {
  let v1 = version1.split(".") || [];
  let v2 = version2.split(".") || [];
  let i = 0;
  j = 0;

  while (i < v1.length || j < v2.length) {
    let s1 = parseInt(v1[i++]) || 0;
    let s2 = parseInt(v2[j++]) || 0;
    if (s1 === s2) continue;
    else if (s1 > s2) return 1;
    else return -1;
  }

  return 0;
};

console.log(compareVersion("1.2", "1.10"));
console.log(compareVersion("10.01", "1.001"));
console.log(compareVersion("1.0", "1.0.0.0.0"));
console.log(compareVersion("1.0.1", "1"));
