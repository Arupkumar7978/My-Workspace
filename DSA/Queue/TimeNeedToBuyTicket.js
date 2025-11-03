function timeNeedToBuy(tickets = [], k = -1) {
  if (k === 0 && tickets[0] === 1) return 1;

  let indexes = Array.from({ length: tickets.length }, (_, i) => i);
  let time = 0;

  while (tickets.length) {
    let ticket = tickets.shift() - 1;
    let index = indexes.shift();
    time++;
    if (index === k && ticket === 0) break;
    if (ticket !== 0) {
      tickets.push(ticket);
      indexes.push(index);
    }
  }
  return time;
}

console.log(timeNeedToBuy([2, 3, 2], 2));
console.log(timeNeedToBuy([5, 1, 1, 1], 0));
