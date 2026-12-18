interface Item{
    getPrice():number
     getName():string
}

class Product implements Item{
    constructor(private name:string,private price:number){}
    getPrice(): number {
        return this.price;
    }
    getName():string{
        return this.name;
    }
}
class Box implements Item{
    private itemBox : Item[]=[]; 
    constructor(private name:string){}
    addItem(item:Item|Box){
        this.itemBox.push(item);
    }
    getName():string{
        return this.name;
    }
    getPrice(): number {
     
        return this.itemBox.reduce((acc , el )=> acc+el.getPrice(),0)
    }
}
const  overcoats = new Box("koshik");
const overcoat1 = new Product('classic', 8 );
const overcoat2 = new Product(' pejack', 6 );
const overcoat3 = new Product('Topcoat ',40000  );
const overcoat4 = new Product ("Trench coat", 5000 );
const overcoat5 = new Product ("Bomber jacket", 8000 );
const overcoatsAutumn = new Box ("autumnCoat");
const  box3 = new Box("rrrr");
overcoats.addItem(overcoat1);
overcoats.addItem(overcoat2);
overcoats.addItem(overcoat3);
overcoatsAutumn.addItem(overcoat4);
overcoatsAutumn.addItem(overcoat5);
overcoats.addItem(overcoatsAutumn);

box3.addItem(overcoats)
console.log(box3.getPrice());