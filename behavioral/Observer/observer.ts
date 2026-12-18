/*Problem Requirement (Observer Pattern)

Build a radio communication system (Observer pattern) where CommandCenterRadio (Subject) adds/removes
RadioObserver subscribers (SecurityOfficer) and broadcasts messages to all of them via callAll, 
while each SecurityOfficer logs the message only if isActive is true.*/

interface RadioObserver {
  receive(message: string): void;
}

class SecurityOfficer implements RadioObserver {
   constructor(private name: string,private  isActive : boolean = true ) {}
    getNeme():string{
        return `${this.name}`
    }
    getInfo(): any[]{
        return [this.name , this.isActive]
    }
    setActive(status: boolean): void {
    this.isActive = status;
  }

  receive(message: string): void {
  if (!this.isActive) {
      return; 
    }
    console.log(`[${this.name}] listen ՝ "${message}"`);// solid
  }
}
 
class CommandCenterRadio   {
    private securityOfficers: RadioObserver[] = [];

  addSecurityOfficer(securityOfficer: RadioObserver): void {
    this.securityOfficers.push(securityOfficer);
  }
  removeSecurityOfficer(securityOfficer: RadioObserver): void {

    this.securityOfficers = this.securityOfficers.filter(el => el !== securityOfficer);
  }

    callAll(massige:string):void{
        this.securityOfficers.forEach(el => el.receive(massige))
    }


}
const radio = new CommandCenterRadio();

const adolf = new SecurityOfficer("Adolf");
const armen = new SecurityOfficer("Armen", false); // Armeni racian anjataca 
const davit = new SecurityOfficer("Davit");
 
radio.addSecurityOfficer(adolf);
radio.addSecurityOfficer(armen);
radio.addSecurityOfficer(davit);

radio.callAll("Whoever is on the radio, report to the guard post ");
 

 
 
armen.setActive(true); //Armen miacrec racian

radio.callAll("Is everyone on the radio?");
 
 
radio.removeSecurityOfficer(davit);

radio.callAll("End the shift");
 
console.log("the firest person", adolf.getNeme());