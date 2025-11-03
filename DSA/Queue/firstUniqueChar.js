var firstUniqChar = function (s) {
  let queue = [];
  let map = new Map();

  for (let i = 0; i < s.length; i++) {
    let c = s[i];
    queue.push(i);
    map.set(c, (map.get(c) || 0) + 1);
    while (map.size && map.get(s[queue[0]]) > 1) {
      queue.shift();
    }
  }

  return !queue.length ? -1 : queue[0];
};

console.log(firstUniqChar("aabb"));
