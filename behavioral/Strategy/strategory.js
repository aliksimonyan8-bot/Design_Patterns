"use strict";
class InCarRoad {
    buildRoute(A, B) {
        return `you ar going from ${A} to ${B} in car`;
    }
}
class BicycleRoad {
    buildRoute(A, B) {
        return `you ar going from ${A} to ${B} in bicikle`;
    }
}
class WalkingStrategy {
    buildRoute(A, B) {
        return `you ar going from ${A} to ${B} in walk`;
    }
}
class MyNavigator {
    A;
    B;
    strategy;
    constructor(A, B, strategy = new InCarRoad()) {
        this.A = A;
        this.B = B;
        this.strategy = strategy;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    build() {
        return this.strategy.buildRoute(this.A, this.B);
    }
}
const nav = new MyNavigator("Yerevan", "Gyumri");
// 1. Ստուգում ենք լռելյայն (մեքենայի) ռազմավարությունը
console.log(nav.build());
console.assert(nav.build() === "You are going from Yerevan to Gyumri by car", "Car strategy failed");
// 2. Փոխում ենք հեծանիվի ռազմավարության
nav.setStrategy(new BicycleRoad());
console.log(nav.build());
console.assert(nav.build() === "You are going from Yerevan to Gyumri by bicycle", "Bicycle strategy failed");
// 3. Փոխում ենք ոտքով քայլելու ռազմավարության
nav.setStrategy(new WalkingStrategy());
console.log(nav.build());
console.assert(nav.build() === "You are going from Yerevan to Gyumri on foot", "Walking strategy failed");
// 4. Ստուգում ենք անմիջապես կոնստրուկտորով ռազմավարություն փոխանցելու դեպքը
const walkNav = new MyNavigator("Kentron", "Arabkir", new WalkingStrategy());
console.log(walkNav.build());
console.assert(walkNav.build() === "You are going from Kentron to Arabkir on foot", "Constructor strategy injection failed");
