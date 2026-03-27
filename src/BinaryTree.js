const Node = require('./Node');

class BinaryTree {
  constructor() {
    this.root = null;
  }

  // 1. 插入節點
  insert(value) {
    const newNode = new Node(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    this._insertNode(this.root, newNode);
  }

  _insertNode(node, newNode) {
    if (newNode.value < node.value) {
      if (!node.left) node.left = newNode;
      else this._insertNode(node.left, newNode);
    } else {
      if (!node.right) node.right = newNode;
      else this._insertNode(node.right, newNode);
    }
  }

  // 2. 搜尋值是否存在：修正為返回節點以符合 expect(node.value).toBe(3)
  search(value) {
    return this._searchNode(this.root, value);
  }

  _searchNode(node, value) {
    if (!node) return null; // 未找到返回 null
    if (value === node.value) return node; // 找到則返回該節點
    if (value < node.value) return this._searchNode(node.left, value);
    return this._searchNode(node.right, value);
  }

  // 3. 中序遍歷：修正為返回數組 [3, 5, 7]
  inOrder() {
    const result = [];
    this._inOrderNode(this.root, result);
    return result;
  }

  _inOrderNode(node, result) {
    if (node) {
      this._inOrderNode(node.left, result);
      result.push(node.value);
      this._inOrderNode(node.right, result);
    }
  }

  // 4. 前序遍歷：修正為返回數組 [5, 3, 7]
  preOrder() {
    const result = [];
    this._preOrderNode(this.root, result);
    return result;
  }

  _preOrderNode(node, result) {
    if (node) {
      result.push(node.value);
      this._preOrderNode(node.left, result);
      this._preOrderNode(node.right, result);
    }
  }

  // 5. 後序遍歷：修正為返回數組 [3, 7, 5]
  postOrder() {
    const result = [];
    this._postOrderNode(this.root, result);
    return result;
  }

  _postOrderNode(node, result) {
    if (node) {
      this._postOrderNode(node.left, result);
      this._postOrderNode(node.right, result);
      result.push(node.value);
    }
  }
}

module.exports = BinaryTree;