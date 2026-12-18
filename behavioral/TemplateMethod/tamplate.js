"use strict";
class Breakfast {
    prepare() {
        this.boilWater();
        this.brewMainItem();
        this.addExtras();
    }
    boilWater() {
        console.log("water is ok");
    }
    addExtras() { }
}
class CoffeeBreakfast extends Breakfast {
    brewMainItem() {
        console.log("make coffe");
    }
    addExtras() {
        console.log("add sugare");
    }
}
class TeaBreakfast extends Breakfast {
    brewMainItem() {
        console.log("make tea");
    }
}
// new CoffeeBreakfast().prepare();
// new TeaBreakfast().prepare();
const coffee = new CoffeeBreakfast();
coffee.prepare();
const tea = new TeaBreakfast();
tea.prepare();
// Ակնկալիք՝ հաջորդաբար կտպի՝
// 1) "Ջուրը եռացնել"
// 2) "Սուրճը եփել"
// 3) "Ավելացնել շաքար"
