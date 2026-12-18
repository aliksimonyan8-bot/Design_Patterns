"use strict";
class TreeType {
    name;
    color;
    maxHeight;
    constructor(name, color, maxHeight) {
        this.name = name;
        this.color = color;
        this.maxHeight = maxHeight;
    }
    draw(x, y) {
        return ` (${x} , ${y}) ays kordinatum ka ${this.color} guyni ${this.maxHeight} m maxheight ov ${this.name} caric `;
    }
}
class TreeFactory {
    trees;
    constructor() {
        this.trees = [];
    }
    getTreeType(name, color, maxHeight) {
        const typeTree = this.trees.find((el) => el.name === name && el.color === color && el.maxHeight === maxHeight);
        if (typeTree) {
            return typeTree;
        }
        else {
            const newtype = new TreeType(name, color, maxHeight);
            this.trees.push(newtype);
            return newtype;
        }
    }
    countOfType() {
        return this.trees.length;
    }
}
class Tree {
    x;
    y;
    type;
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
    }
    plant() {
        return this.type.draw(this.x, this.y);
    }
}
class Forest {
    forestTrees = [];
    factory = new TreeFactory();
    plantTree(x, y, name, color, maxHeight) {
        const type = this.factory.getTreeType(name, color, maxHeight);
        const tree = new Tree(x, y, type);
        this.forestTrees.push(tree);
    }
    renderAll() {
        return this.forestTrees.map((tree) => tree.plant());
    }
    getTypesCount() {
        return {
            totalTrees: this.forestTrees.length,
        };
    }
}
// --- 1. Ստուգում ենք TreeFactory-ի քեշավորումը (Flyweight-ի հիմնական իմաստը) ---
const factory = new TreeFactory();
const oak1 = factory.getTreeType("Oak", "Green", 25);
const oak2 = factory.getTreeType("Oak", "Green", 25);
const pine = factory.getTreeType("Pine", "DarkGreen", 30);
// Նույն տվյալների դեպքում պետք է վերադարձնի ՃՇԳՐՏՈՐԵՆ նույն օբյեկտը հիշողության մեջ
console.log("Same Oak reference:", oak1 === oak2); // true
console.log("Oak vs Pine reference:", oak1 === pine); // false
console.log("Unique types in factory:", factory.countOfType()); // 2
// --- 2. Ստուգում ենք Forest-ը ---
const forest = new Forest();
forest.plantTree(10, 20, "Oak", "Green", 25);
forest.plantTree(15, 40, "Oak", "Green", 25); // արդեն եղած տեսակ է
forest.plantTree(5, 12, "Pine", "DarkGreen", 30); // նոր տեսակ է
forest.plantTree(80, 90, "Oak", "Green", 20); // ուրիշ maxHeight, ուրեմն նոր տեսակ է
console.log("\n--- Rendered Trees ---");
console.log(forest.renderAll());
console.log("\n--- Forest Stats ---");
// Եթե քո հին անունն ես թողել՝ getTypesCount()
console.log(forest.getTypesCount()); // { totalTrees: 4 }
// Իսկ եթե մաքրված տարբերակն ես օգտագործում՝ getStats()
// console.log(forest.getStats()); // { totalTrees: 4, uniqueTypes: 3 }
