function RecentCounter() {
  this.queue = [];
}

RecentCounter.prototype.ping = function (t) {
  this.queue.push(t);
  let timeDiff = t - 3000;

  while (this.queue[0] < timeDiff) {
    this.queue.shift();
  }

  return this.queue.length;
};

let recentCounter = new RecentCounter();

console.log(recentCounter.ping(1)); // [1] -> size = 1
console.log(recentCounter.ping(100)); // [1,100] -> size = 2
console.log(recentCounter.ping(3001)); // [1,100,3001] -> size = 3
console.log(recentCounter.ping(3002)); // remove 1 -> [100,3001,3002] -> size = 3

console.log("size: ", recentCounter.queue);
