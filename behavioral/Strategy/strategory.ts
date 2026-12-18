/* 
Navigation System — Strategy Design Pattern (TypeScript)

This project demonstrates the Strategy Design Pattern by decoupling 
route-building algorithms from the main navigator context. */
interface RouteStrategy {
  buildRoute(A: string, B: string): string;
}
class InCarRoad implements RouteStrategy {
  buildRoute(A: string, B: string): string {
    return `you ar going from ${A} to ${B} in car`;
  }
}
class BicycleRoad implements RouteStrategy {
  buildRoute(A: string, B: string): string {
    return `you ar going from ${A} to ${B} in bicikle`;
  }
}
class WalkingStrategy implements RouteStrategy {
  buildRoute(A: string, B: string): string {
    return `you ar going from ${A} to ${B} in walk`;
  }
}

class MyNavigator {
  private strategy: RouteStrategy;

  constructor(
    private A: string,
    private B: string,
    strategy: RouteStrategy = new InCarRoad(),
  ) {
    this.strategy = strategy;
  }

  setStrategy(strategy: RouteStrategy): void {
    this.strategy = strategy;
  }

  build(): string {
    return this.strategy.buildRoute(this.A, this.B);
  }
}


const nav = new MyNavigator("Yerevan", "Gyumri");
console.log(nav.build());

nav.setStrategy(new BicycleRoad());
console.log(nav.build());

nav.setStrategy(new WalkingStrategy());
console.log(nav.build());

const walkNav = new MyNavigator("Kentron", "Arabkir", new WalkingStrategy());
console.log(walkNav.build());