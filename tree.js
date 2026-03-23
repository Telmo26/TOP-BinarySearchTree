import { mergeSort } from "./mergeSort.js";

class Node {
    constructor(value, left, right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

export class Tree {
    #root = null;
    constructor(values) {
        if (values instanceof Array) {
            values = removeDuplicate(values);
            values = mergeSort(values);
            this.#root = buildTree(values);
        }
    }

    includes(value) {
        let node = this.#root;
        while (node !== null) {
            if (node.value === value) return true;
            else if (value > node.value) node = node.right;
            else node = node.left;
        }

        return false
    }

    insert(value) {
        let node = this.#root;
        if (node === null) {
            this.#root = new Node(value, null, null);
            return;
        }


        while (node !== null) {
            if (value > node.value && node.right !== null) {
                node = node.right;
            } else if (value < node.value && node.left !== null) {
                node = node.left;
            } else break;
        }

        if (value > node.value) {
            node.right = new Node(value, null, null);
        } else if (value < node.value) {
            node.left = new Node(value, null, null);
        }
    }

    deleteItem(value) {
        const delNode = (node, v) => {
            if (node === null) return node;

            if (v < node.value) node.left = delNode(node.left, v);
            else if (v > node.value) node.right = delNode(node.right, v);
            else {
                if (node.left === null) return node.right;
                if (node.right === null) return node.left;

                const succ = inorderSuccessor(node);
                node.value = succ.value;
                node.right = delNode(node.right, succ.value);
            }
            return node
        }

        this.#root = delNode(this.#root, value);
    }

    levelOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("A callback is required");
        }

        let queue = [this.#root];

        while (queue.length !== 0) {
            const node = queue.at(0);
            queue.splice(0, 1);

            callback(node.value);
            if (node.left) queue.push(node.left)
            if (node.right) queue.push(node.right)
        }
    }

    inOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("A callback is required");
        }

        const inOrderRec = (node, callback) => {
            if (node.left) inOrderRec(node.left, callback);
            callback(node.value);
            if (node.right) inOrderRec(node.right, callback)
        }

        if (this.#root) inOrderRec(this.#root, callback)
    }

    preOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("A callback is required");
        }

        const preOrderRec = (node, callback) => {
            callback(node.value);
            if (node.left) preOrderRec(node.left, callback);
            if (node.right) preOrderRec(node.right, callback)
        }

        if (this.#root) preOrderRec(this.#root, callback)
    }

    postOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("A callback is required");
        }

        const postOrderRec = (node, callback) => {
            if (node.left) postOrderRec(node.left, callback);
            if (node.right) postOrderRec(node.right, callback);
            callback(node.value);
        }

        if (this.#root) postOrderRec(this.#root, callback)
    }

    height(value) {
        let node = this.#root;
        
        while (node && node.value !== value) {
            if (value < node.value) {
                node = node.left;
            } else {
                node = node.right;
            }
        }

        if (!node) return undefined;

        const dfs = (node, height) => {
            if (!node || (!node.left && !node.right)) return height;

            return Math.max(dfs(node.left, 1), dfs(node.right, 1));
        }

        return dfs(node, 0);
    }

    depth(value) {
        let node = this.#root;
        let depth = 0;
        while (node !== null) {
            if (value === node.value) return depth;

            if (value < node.value) {
                node = node.left;
            } else {
                node = node.right;
            }
            depth++;
        }

        return undefined
    }

    isBalanced() {
        const checkHeight = (node) => {
            if (node === null) return 0;

            const leftHeight = checkHeight(node.left);
            if (leftHeight === -1) return -1;

            const rightHeight = checkHeight(node.right);
            if (rightHeight === -1) return -1;

            if (Math.abs(leftHeight - rightHeight) > 1) return -1;

            return Math.max(leftHeight, rightHeight) + 1
        }

        return checkHeight(this.#root) !== -1;
    }

    rebalance() {
        let array = [];
        this.inOrderForEach((val) => array.push(val)); // The array will be ordered because this is a BST

        this.#root = buildTree(array);
    }

    display() {
        const prettyPrint = (node, prefix = '', isLeft = true) => {
            if (node === null || node === undefined) {
                return;
            }

            prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
            console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
            prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
        }

        prettyPrint(this.#root)
    }
}

function buildTree(values) {
    function buildTreeRecursive(array, start, end) {
        if (start > end) return null // We reached a leaf

        const middle = Math.round((end + start)/2);
        
        const left = buildTreeRecursive(array, start, middle - 1);
        const right = buildTreeRecursive(array, middle + 1, end);

        return new Node(array[middle], left, right)
    }

    return buildTreeRecursive(values, 0, values.length-1)
}

function removeDuplicate(values) {
    const set = new Set(values);
    return new Array(...set.keys());
}

function inorderSuccessor(node) {
    let current = node.right;
    while (current !== null && current.left !== null) {
        current = current.left;
    }
    return current;
}