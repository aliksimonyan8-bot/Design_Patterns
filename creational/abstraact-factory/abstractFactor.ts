type RoomStyle = "modern" | "victorian";

interface Chair {
  hasLegs(): number;
  sitOn(): string;
}
interface Table {
  hasSurface(): boolean;
  putItem(item: string): string;
}
interface RoomFactory {
  createChair(): Chair;
  createTable(): Table;
}
class ModernChair implements Chair {
  constructor(private legs: number = 1) {}
  hasLegs(): number {
    return this.legs;
  }
  sitOn(): string {
    return `you are seat in modern chair`;
  }
}
class ModernTable implements Table {
  hasSurface(): boolean {
    return true;
  }
  putItem(item: string): string {
    return `in table has ${item}`;
  }
}
class VictorianChair implements Chair {
  constructor(private legs: number = 4) {}
  hasLegs(): number {
    return this.legs;
  }
  sitOn(): string {
    return `you are seat in victorian chair`;
  }
}
class VictorianTable implements Table {
  hasSurface(): boolean {
    return true;
  }
  putItem(item: string): string {
    return `${item} in victorian table `;
  }
}
class ModernFactory implements RoomFactory {
  createChair(): Chair {
    return new ModernChair();
  }
  createTable(): Table {
    return new ModernTable();
  }
}
class VictorianFactory implements RoomFactory {
  createChair(): Chair {
    return new VictorianChair();
  }
  createTable(): Table {
    return new VictorianTable();
  }
}

function furnishRoom(factory: RoomFactory) {
  const chair = factory.createChair();
  const table = factory.createTable();

  console.log(chair.hasLegs(), chair.sitOn());
  console.log(table.hasSurface(), table.putItem("tea cup and milk cup"));
}

function startApp(style: RoomStyle) {
  let factory: RoomFactory;
  if (style === "modern") {
    factory = new ModernFactory();
  } else {
    factory = new VictorianFactory();
  }
  furnishRoom(factory);
}

startApp("modern");
startApp("victorian");

/* Test cases*/ 
{
  const modernFactory = new ModernFactory();
  const victorianFactory = new VictorianFactory();

  const chair1 = modernFactory.createChair();
  const chair2 = modernFactory.createChair();
  console.log("Different chair instances:", chair1 !== chair2); // true

  const modernTable = modernFactory.createTable();
  console.log("Modern chair:", chair1.hasLegs(), chair1.sitOn());
  // 1 you are seat in modern chair
  console.log(
    "Modern table:",
    modernTable.hasSurface(),
    modernTable.putItem("coffee"),
  );
  // true in table has coffee

  const victorianChair = victorianFactory.createChair();
  const victorianTable = victorianFactory.createTable();
  console.log(
    "Victorian chair:",
    victorianChair.hasLegs(),
    victorianChair.sitOn(),
  );
  // 4 you are seat in victorian chair
  console.log(
    "Victorian table:",
    victorianTable.hasSurface(),
    victorianTable.putItem("tea"),
  );
  // true tea in victorian table

  // 4. Ստուգում ենք ընդհանուր հավելվածի մեկնարկը
  startApp("modern");
  startApp("victorian");
}