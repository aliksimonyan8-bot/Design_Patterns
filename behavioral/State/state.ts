 interface LampState {
press(lamp: Lamp): string;
}

// 2. Հիմնական օբյեկտը (Context)
class Lamp {
constructor( private state: LampState){}

setState(newState: LampState): void {
this.state = newState;
}

click(): string {
return  this.state.press(this);
}
}
class OffState implements LampState {
press(lamp: Lamp): string {
lamp.setState(new OnState());
return `Lamp is on` ;
}
}
class OnState implements LampState {
press(lamp: Lamp): string {

lamp.setState(new OffState());
return `Lamp is off`

}
}
const room = new OffState();
const lamp = new Lamp( room);

console.log(lamp.click());
console.log(lamp.click());
console.log(lamp.click());