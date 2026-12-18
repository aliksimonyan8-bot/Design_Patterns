class TreeType {
  constructor(
    public name: string,
    public color: string,
    public maxHeight: number,
  ) {}
  draw(x: number, y: number): string {
    return ` (${x} , ${y}) ays kordinatum ka ${this.color} guyni ${this.maxHeight} m maxheight ov ${this.name} caric `;
  }
}

class TreeFactory {
  private trees: TreeType[];
  constructor() {
    this.trees = [];
  }
  getTreeType(name: string, color: string, maxHeight: number): TreeType {
    const typeTree = this.trees.find(
      (el) =>
        el.name === name && el.color === color && el.maxHeight === maxHeight,
    );
    if (typeTree) {
      return typeTree;
    } else {
      const newtype = new TreeType(name, color, maxHeight);
      this.trees.push(newtype);
      return newtype;
    }
  }
  countOfType(): number {
    return this.trees.length;
  }
}

class Tree {
  constructor(
    public x: number,
    public y: number,
    public type: TreeType,
  ) {}

  plant(): string {
    return this.type.draw(this.x, this.y);
  }
}
class Forest{
    private forestTrees: Tree[] = [];
    private factory: TreeFactory = new TreeFactory();

  plantTree(x: number, y: number, name: string, color: string ,maxHeight:number): void {
    const type = this.factory.getTreeType(name, color, maxHeight);
    const tree = new Tree(x, y, type);
    this.forestTrees.push(tree);
  }

  renderAll(): string[] {
    return this.forestTrees.map((tree:Tree) => tree.plant());
  }

  getTypesCount(): { totalTrees: number; } {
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