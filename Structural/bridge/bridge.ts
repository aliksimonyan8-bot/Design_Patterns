interface Color{
    applyColor() : string;
}

class Red implements Color{
   
    applyColor(): string {
        return "red"
    }
}

class Blue implements Color{
    applyColor(): string {
         return "blue"
    }
}

abstract class Shape {
    constructor(protected color: Color) {}
    draw() : string{
       throw new Error ("")
    }
}
class Circle extends Shape{
    draw() : string{
        return `Drawing Circle with ${this.color.applyColor()} color`
    }
}
class Square extends Shape{
draw() : string{
        return  `Drawing square with ${this.color.applyColor()} color`
    }
}


const redCircle = new Circle(new Red());
redCircle.draw(); // Drawing Circle with Red color

const blueSquare = new Square(new Blue());
console.log(blueSquare.draw());
// kuzem kavelacnem deghin guyn 
//kuzem yerankyun ksarqem nor class 
// bayc et amen inchi het im shape chi poxi
