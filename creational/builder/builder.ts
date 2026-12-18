// Խնդիր. Ավտոմեքենայի կոնֆիգուրատոր (Builder Pattern)
// Նպատակը
// Մշակել ավտոմեքենաների քայլ առ քայլ հավաքման համակարգ այնպես, որ հնարավոր լինի ստանալ տարբեր կոմպլեկտացիաներով մեքենաներ 
// (jeep, sedan, coupe)՝ առանց բազմաթիվ արգումենտներով բարդ կոնստրուկտորներ օգտագործելու։
// Ինչ պետք է իրականացնել


export{}

type CarType = "jeep" | "sedan" | "coupe";
type EngineType = "diesel" | "benzin";
type Trim = "base" | "full";
class Car {
  constructor(
    private type: CarType = "sedan",
    private engine: string[] = ["benzin", "1,8 litr"],
    private trim: Trim = "base",
  ) {}

  getDetails(): string {
    return `${this.type} ${this.engine.join(" ")} ${this.trim}`;
  }
}

class CarBuilder {
  private type: CarType = "sedan";
  private engine: string[] = ["benzin", "1.8 litr"];
  private trim: Trim = "base";

  setType(type: CarType): this {
    this.type = type;
    return this;
  }
  setEngine(engine: EngineType, litr: number): this {
    if (engine && litr > 0) {
      this.engine = [`${engine}`, `${litr} litr`];
    } else {
      throw new TypeError(`${litr} is not valide number for engine`);
    }
    return this;
  }
  setTrim(trim: Trim): this {
    this.trim = trim;
    return this;
  }

  build(): Car {
    return new Car(this.type, [...this.engine], this.trim);
  }
}
const jeep = new CarBuilder()
  .setEngine("diesel", 3)
  .setType("jeep")
  .setTrim("full")
  .build();

console.log(jeep.getDetails());

/*
+--------------------------------------------------+
|                       Car                        |
+--------------------------------------------------+
| - type: CarType = "sedan"                        |
| - engine: string[] = ["benzin", "1.8 litr"]      |
| - trim: Trim = "base"                            |
+--------------------------------------------------+
| + getDetails(): string                           |
+--------------------------------------------------+
                         ^
                         | <<creates>>
                         |
+--------------------------------------------------+
|                    CarBuilder                    |
+--------------------------------------------------+
| - type: CarType = "sedan"                        |
| - engine: string[] = ["benzin", "1.8 litr"]      |
| - trim: Trim = "base"                            |
+--------------------------------------------------+
| + setType(type: CarType): this                   |
| + setEngine(engine: EngineType, litr: num): this |
| + setTrim(trim: Trim): this                      |
| + build(): Car                                   |
+--------------------------------------------------+
                         ^
                         | (uses / chains)
                         |
               +-------------------+
               |   Client Code     |
               +-------------------+
               
*/ 