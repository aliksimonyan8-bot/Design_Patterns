abstract class Breakfast {
  prepare(): void {
    this.boilWater();
    this.brewMainItem();
    this.addExtras();
  }

  private boilWater(): void {
    console.log("water is ok");
  }

  protected abstract brewMainItem(): void;

  protected addExtras(): void {}
}

class CoffeeBreakfast extends Breakfast {
  protected brewMainItem(): void {
    console.log("make coffe");
  }

  protected addExtras(): void {
    console.log("add sugare");
  }
}

class TeaBreakfast extends Breakfast {
  protected brewMainItem(): void {
    console.log("make tea");
  }
}

// new CoffeeBreakfast().prepare();
// new TeaBreakfast().prepare();
const coffee = new CoffeeBreakfast();
coffee.prepare();
const tea = new TeaBreakfast()
tea.prepare()

// Ակնկալիք՝ հաջորդաբար կտպի՝
// 1) "Ջուրը եռացնել"
// 2) "Սուրճը եփել"
// 3) "Ավելացնել շաքար"