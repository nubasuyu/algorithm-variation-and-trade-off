/* 1 Queue Implementations */
/* 1a. Array-Based Queue (Fixed Size) */

class ArrayQueue {
  constructor(size) {
    this.queue = new Array(size);
    this.front = 0;
    this.rear = -1;
    this.size = 0;
    this.capacity = size;
  }

  enqueue(element) {
    if (this.size === this.capacity) {
      console.log("Queue is full!");
      return;
    }
    this.rear = (this.rear + 1) % this.capacity;
    this.queue[this.rear] = element;
    this.size++;
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log("Queue is empty!");
      return null;
    }
    const element = this.queue[this.front];
    this.front = (this.front + 1) % this.capacity;
    this.size--;
    return element;
  }

  peek() {
    if (this.isEmpty()) {
      console.log("Queue is empty!");
      return null;
    }
    return this.queue[this.front];
  }

  isEmpty() {
    return this.size === 0;
  }
}

/* 1b. Linked List-Based Queue (Dynamic Size) */

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedListQueue {
  constructor() {
    this.front = null;
    this.rear = null;
    this.size = 0;
  }

  enqueue(element) {
    const node = new Node(element);
    if (!this.front) {
      this.front = node;
      this.rear = node;
    } else {
      this.rear.next = node;
      this.rear = node;
    }
    this.size++;
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log("Queue is empty!");
      return null;
    }
    const element = this.front.value;
    this.front = this.front.next;
    if (!this.front) this.rear = null; // queue became empty
    this.size--;
    return element;
  }

  peek() {
    if (this.isEmpty()) {
      console.log("Queue is empty!");
      return null;
    }
    return this.front.value;
  }

  isEmpty() {
    return this.size === 0;
  }
}

/* 2 Priority Queue Implementations */
/* 2a. Min-Heap-Based Priority Queue */

class MinHeapPriorityQueue {
  constructor() {
    this.heap = [];
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  peekMin() {
    if (this.isEmpty()) {
      console.log("Priority Queue is empty!");
      return null;
    }
    return this.heap[0];
  }

  insert(element) {
    this.heap.push(element);
    this.heapifyUp(this.heap.length - 1);
  }

  extractMin() {
    if (this.isEmpty()) {
      console.log("Priority Queue is empty!");
      return null;
    }
    const min = this.heap[0];
    const last = this.heap.pop();
    if (!this.isEmpty()) {
      this.heap[0] = last;
      this.heapifyDown(0);
    }
    return min;
  }

  heapifyUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.heap[parent] <= this.heap[index]) break;
      [this.heap[parent], this.heap[index]] = [this.heap[index], this.heap[parent]];
      index = parent;
    }
  }

  heapifyDown(index) {
    const n = this.heap.length;
    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < n && this.heap[left] < this.heap[smallest]) smallest = left;
      if (right < n && this.heap[right] < this.heap[smallest]) smallest = right;

      if (smallest === index) break;
      [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
      index = smallest;
    }
  }
}

/* 2b. Ordered Array-Based Priority Queue */

class OrderedArrayPriorityQueue {
  constructor() {
    this.array = [];
  }

  isEmpty() {
    return this.array.length === 0;
  }

  peekMin() {
    if (this.isEmpty()) {
      console.log("Priority Queue is empty!");
      return null;
    }
    return this.array[0]; // smallest element at the start
  }

  insert(element) {
    // Find the correct position to insert to maintain order
    let i = this.array.length - 1;
    while (i >= 0 && this.array[i] > element) {
      i--;
    }
    this.array.splice(i + 1, 0, element);
  }

  extractMin() {
    if (this.isEmpty()) {
      console.log("Priority Queue is empty!");
      return null;
    }
    return this.array.shift();
  }
}

/* Practice Example Usage for Testing */

console.log("=== Array Queue ===");
const aq = new ArrayQueue(3);
aq.enqueue(10);
aq.enqueue(20);
aq.enqueue(30);
aq.enqueue(40); // Queue is full
console.log(aq.dequeue()); // 10
console.log(aq.peek()); // 20

console.log("=== Linked List Queue ===");
const llq = new LinkedListQueue();
llq.enqueue(10);
llq.enqueue(20);
console.log(llq.dequeue()); // 10
console.log(llq.peek()); // 20

console.log("=== Min-Heap Priority Queue ===");
const minHeapPQ = new MinHeapPriorityQueue();
minHeapPQ.insert(30);
minHeapPQ.insert(10);
minHeapPQ.insert(20);
console.log(minHeapPQ.peekMin()); // 10
console.log(minHeapPQ.extractMin()); // 10

console.log("=== Ordered Array Priority Queue ===");
const oaPQ = new OrderedArrayPriorityQueue();
oaPQ.insert(30);
oaPQ.insert(10);
oaPQ.insert(20);
console.log(oaPQ.peekMin()); // 10
console.log(oaPQ.extractMin()); // 10