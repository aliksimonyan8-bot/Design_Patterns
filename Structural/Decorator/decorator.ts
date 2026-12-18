interface Layer {
  info(): string;
}

class Shirt implements Layer {
  info(): string {
    return `shirt`;
  }
}

class Sweater implements Layer {
  constructor(private next: Layer) {}
//amen layer piti pahi hajord layer ancnelu hnaravorutyun 
  info(): string {
    return `${this.next.info()} + sweater`;
  }
}

class Jacket implements Layer {
  constructor(private next: Layer) {}

  info(): string {
    return `${this.next.info()} + jacket`;
  }
}
const look1 = new Jacket(new Sweater(new Shirt()));
console.log(look1.info()); // "shirt + sweater + jacket"
const look2 = new Sweater(new Jacket((new Shirt())))
console.log(look2.info());

