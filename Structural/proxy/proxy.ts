interface Gate {
  openForPlate(plateNumber: string): string;
}

class RealParkingGate implements Gate {
    private  plateNumbers : string[] = [
    "77XX777",
    "33II737",
    "77II373",
    "37II036",
    "65II895",
  ];
    
  getPlateNumber(plateNumber:string):boolean{
       return this.plateNumbers.includes(plateNumber);     
    }
    openForPlate(plateNumber: string):string{
     return  `darpasnery bacvecin ${plateNumber} i hamar`
    }
}

class ParkingGateProxy implements Gate {
  private gate = new RealParkingGate();
  private allowedPlatesCache:string[] = []

  openForPlate(plateNumber: string): string {
    const normalized = plateNumber.trim().toUpperCase();

    if (this.allowedPlatesCache.includes(normalized) ){
        return `baceci darpasnery ${normalized} es meqenayi hamar`
    } 
        if (!this.gate.getPlateNumber(normalized)) {
        
        return `${normalized} es hamarov meqenan mutqi iravunq chuni`
    } 
    this.allowedPlatesCache.push(normalized);
    return this.gate.openForPlate(normalized);
       
    }
}
const parkingGate: Gate = new ParkingGateProxy();

console.log(parkingGate.openForPlate("77XX777")); // 
parkingGate.openForPlate("33II737")//


 