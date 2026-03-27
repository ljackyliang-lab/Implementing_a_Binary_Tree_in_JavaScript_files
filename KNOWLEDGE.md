# Binary Tree Data Structure

## Section 1: Core Concept & Mental Model

A binary tree is a tree data structure in which each node has at most two children, referred to as the left child and the right child. The binary tree is used to implement binary search trees, which allow for efficient searching, insertion, and deletion operations.

### Analogy

Imagine a library with books organized on shelves. Each shelf represents a node in the binary tree, and the books on the left and right sides of the shelf represent the left and right children, respectively.

### How it operates within system memory

In system memory, a binary tree is represented using nodes, where each node contains a value and references to its left and right children. The tree is built by recursively inserting nodes while maintaining the binary search tree property.

## Section 2: Deep Dive

### Key Terms

- Node: The basic unit of a binary tree, containing a value and references to its children.
- Binary Search Tree (BST): A binary tree where the value of each node is greater than or equal to the values in its left subtree and less than or equal to the values in its right subtree.

### Functions

- Insertion: Inserts a new node while maintaining the BST property.
- Search: Finds a node with a specific value.
- Traversal: Visits nodes in a specific order (in-order, pre-order, post-order).

### Time/Space Complexity

- Insertion: O(h), where h is the height of the tree.
- Search: O(h)
- Traversal: O(n), where n is the number of nodes.

### Code Snippets

```javascript
class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    // Insertion logic
  }

  search(value) {
    // Search logic
  }

  inOrder() {
    // In-order traversal logic
  }

  preOrder() {
    // Pre-order traversal logic
  }

  postOrder() {
    // Post-order traversal logic
  }
}
```

## Section 3: The Debugging Lab

### Common Error Messages

1. `Cannot read property 'left' of null`
   - This error occurs when trying to access the left or right property of a null node. To fix, ensure that the root node is initialized before accessing its children.

2. `Maximum call stack size exceeded`
   - This error occurs when the insertion or traversal method causes infinite recursion. To fix, ensure that the base case of the recursion is properly defined.

3. `ReferenceError: variable is not defined`
   - This error occurs when a variable is used before it is declared. To fix, declare and initialize variables before using them.

### Walkthrough

Use print statements or a debugger to isolate and fix these errors. For example, to debug the `insert` method, add print statements to track the current node being processed and the values being inserted.

## Section 4: External Resources

- [VisuAlgo: Binary Tree Visualization](https://visualgo.net/en/bst) - A visual tool for understanding binary tree operations.
- [GeeksforGeeks: Binary Tree](https://www.geeksforgeeks.org/binary-tree/) - A comprehensive guide to binary trees, including properties, traversals, and algorithms.
