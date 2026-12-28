# LRU Cache Visualizer

## 📌 Project Overview

The **LRU (Least Recently Used) Cache Visualizer** demonstrates how an LRU cache works by managing data based on its usage frequency.

When the cache reaches its maximum capacity, the least recently used element is automatically removed to make space for new data.

## 🎯 Features

- Implemented LRU Cache using **HashMap and Doubly Linked List**.
- Supports `get()` and `put()` operations.
- Maintains recently accessed elements at the front.
- Automatically removes the least recently used element when capacity is full.
- Achieves **O(1) average time complexity** for cache operations.

## 🛠️ Technologies Used

- Java
- HashMap
- Doubly Linked List
- Data Structures and Algorithms

## ⚙️ How It Works

1. **HashMap:** Stores keys and references to their corresponding nodes for fast lookup.
2. **Doubly Linked List:** Maintains the order of recently used elements.
3. **Most Recently Used (MRU):** Stored near the head of the list.
4. **Least Recently Used (LRU):** Stored near the tail of the list.
5. When the cache exceeds its capacity, the least recently used element is removed.

## ⏱️ Time and Space Complexity

| Operation | Complexity |
|---|---|
| Get | O(1) average |
| Put | O(1) average |
| Remove LRU | O(1) |
| Space | O(Capacity) |

## ▶️ Example

**Cache Capacity:** 2

| Operation | Cache State (MRU → LRU) |
|---|---|
| `put(1, 100)` | 1 |
| `put(2, 200)` | 2 → 1 |
| `get(1)` | 1 → 2 |
| `put(3, 300)` | 3 → 1 |

**Explanation:** When key `3` is inserted, key `2` is removed because it is the least recently used.

## 🚀 Learning Outcomes

- Understanding HashMap operations.
- Implementing Doubly Linked Lists.
- Learning cache management techniques.
- Understanding time and space complexity.
- Applying data structures to solve real-world problems.

## 👨‍💻 Author

**Mohammed Salman**

- GitHub: https://github.com/Salman-3005
- LinkedIn: https://www.linkedin.com/in/salman-mohammed-8a782a339/
