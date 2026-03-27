const BinaryTree = require('../src/BinaryTree');
const Node = require('../src/Node');

describe('BinaryTree', () => {
  let tree;
  beforeEach(() => {
    tree = new BinaryTree();
  });

  describe('insert', () => {
    it('should insert a new node', () => {
      tree.insert(5);
      expect(tree.root.value).toBe(5);
    });
  });

  describe('search', () => {
    it('should find a node with a specific value', () => {
      tree.insert(5);
      tree.insert(3);
      tree.insert(7);
      const node = tree.search(3);
      expect(node.value).toBe(3);
    });
  });

  describe('inOrder', () => {
    it('should return the values in in-order traversal', () => {
      tree.insert(5);
      tree.insert(3);
      tree.insert(7);
      const values = tree.inOrder();
      expect(values).toEqual([3, 5, 7]);
    });
  });

  describe('preOrder', () => {
    it('should return the values in pre-order traversal', () => {
      tree.insert(5);
      tree.insert(3);
      tree.insert(7);
      const values = tree.preOrder();
      expect(values).toEqual([5, 3, 7]);
    });
  });

  describe('postOrder', () => {
    it('should return the values in post-order traversal', () => {
      tree.insert(5);
      tree.insert(3);
      tree.insert(7);
      const values = tree.postOrder();
      expect(values).toEqual([3, 7, 5]);
    });
  });
});