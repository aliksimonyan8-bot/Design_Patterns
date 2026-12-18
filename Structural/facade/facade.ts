// AutoStart/Stop

 
class Engine{
    start(): string{
        return 'engine is started'
    }
    stop(): string{
        return "enginr stoped"
    }     
} 
class Doors{
    lock():string{
        return "Doors are locked"
    }
    unlock():string{
        return "doors unlocked "
    }
}

class ClimateControl{
    setTemp(deg: number): string{
        return "temp set to " + deg
    }
    turnOff(): string{
        return "climate off"

    }
}
class CarFacade{
    private engine: Engine;
  private doors: Doors;
  private climate: ClimateControl;

  constructor() {
    this.engine = new Engine();
    this.doors = new Doors();
    this.climate = new ClimateControl();
  }
    readyToDrive(): string[] {
        return [
            this.doors.unlock(),
            this.engine.start(),
            this.climate.setTemp(22),
        ];
    }

    parkAndLeave(): string[] {
        return [
            this.climate.turnOff(),
            this.engine.stop(),
            this.doors.lock(),
        ];
    }

}



const car = new CarFacade();

console.log(car.readyToDrive());
// [ 'doors unlocked', 'engine started', 'temp set to 22' ]

console.log(car.parkAndLeave());
// [ 'climate off', 'engine stopped', 'doors locked' ]