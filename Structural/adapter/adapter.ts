
interface ModernPrinter {
    print(text:string):string
}
class OldPrinter  {
    oldPrint(text:string ,countPages:number):string{
        return `${text} has ${countPages} pages` 
    }
}

class Adapter implements ModernPrinter{
    private oldPrinter: OldPrinter;
    constructor(oldPrinter:OldPrinter){
        this.oldPrinter =oldPrinter;
    }
    print(text: string): string {
      return this.oldPrinter.oldPrint(text,text.length);
    }
}
class Client {
    constructor(private printer:ModernPrinter){}
    printText(text:string):string{
        return this.printer.print(text);
    }
}


const oldPrinter = new OldPrinter();
const adapter = new Adapter(oldPrinter);
const client = new Client(adapter);

console.log(client.printText("Hello"));
