class Node {
  data;
  next;
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

class Queue {
  head;
  tail;

  constructor() {
    this.head = this.tail = null;
  }

  empty() {
    return Boolean(this.head === null);
  }
  push(data) {
    const newNode = new Node(data);
    if (this.empty()) {
      this.head = this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
  }

  pop() {
    if (this.empty()) return null;
    let tempNode = this.head;
    this.head = this.head.next;
    return tempNode.data;
  }

  front() {
    if (this.empty()) return -1;
    return this.head.data;
  }
}

const queue = new Queue();

queue.push(1);
queue.push(2);
queue.push(3);

console.log(queue);
let get1 = queue.pop();
console.log(queue);

console.log(get1);
console.log(queue.front());
