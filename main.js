import { Tree } from "./tree.js";

const array = [];
const upperBound = 10;

for (let i = 0 ; i < upperBound ; i++) {
    const val = Math.floor(Math.random() * 100);
    array.push(val)
}

const tree = new Tree(array);
console.log(`Initial Tree - balanced: ${tree.isBalanced()}`);
tree.display();

let string = "";
tree.levelOrderForEach((val) => string += val + " ");
console.log(`Level-order string: ${string}`);

string = "";
tree.preOrderForEach((val) => string += val + " ");
console.log(`Pre-order string: ${string}`);

string = "";
tree.inOrderForEach((val) => string += val + " ");
console.log(`In-order string: ${string}`);

string = "";
tree.postOrderForEach((val) => string += val + " ");
console.log(`Post-order string: ${string}`);

for (let i = 0 ; i < upperBound/2 ; i++) {
    const val = Math.floor(Math.random() * 20) + 100;
    tree.insert(val);
}

console.log(`New Tree - balanced: ${tree.isBalanced()}`);
tree.display();

tree.rebalance();
console.log(`New Tree - rebalanced: ${tree.isBalanced()}`);
tree.display();

string = "";
tree.levelOrderForEach((val) => string += val + " ");
console.log(`Level-order string: ${string}`);

string = "";
tree.preOrderForEach((val) => string += val + " ");
console.log(`Pre-order string: ${string}`);

string = "";
tree.inOrderForEach((val) => string += val + " ");
console.log(`In-order string: ${string}`);

string = "";
tree.postOrderForEach((val) => string += val + " ");
console.log(`Post-order string: ${string}`);