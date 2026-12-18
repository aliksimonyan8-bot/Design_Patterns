"use strict";
class Engine {
    isRunning;
    constructor(isRunning = false) {
        this.isRunning = isRunning;
    }
    start() {
        if (this.isRunning) {
            return "Engine is already running";
        }
        this.isRunning = true;
        return "Engine started";
    }
    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            return "Engine stopped";
        }
        return "Engine is already off";
    }
    getStatus() {
        return this.isRunning;
    }
}
class StartEngineCommand {
    engine;
    constructor(engine) {
        this.engine = engine;
    }
    execute() {
        return this.engine.start();
    }
    undo() {
        return this.engine.stop();
    }
}
class StopEngineCommand {
    engine;
    constructor(engine) {
        this.engine = engine;
    }
    execute() {
        return this.engine.stop();
    }
    undo() {
        return this.engine.start();
    }
}
class CarButton {
    currentCommand;
    lastExecutedCommand;
    setCommand(command) {
        this.currentCommand = command;
    }
    press() {
        if (!this.currentCommand) {
            return "No command assigned";
        }
        const result = this.currentCommand.execute();
        this.lastExecutedCommand = this.currentCommand;
        return result;
    }
    pressUndo() {
        if (!this.lastExecutedCommand) {
            return "Nothing to undo";
        }
        return this.lastExecutedCommand.undo();
    }
}
const engine = new Engine();
const button = new CarButton();
const startCmd = new StartEngineCommand(engine);
const stopCmd = new StopEngineCommand(engine);
button.setCommand(startCmd);
console.log(button.press()); // "Engine started"
button.setCommand(stopCmd);
console.log(button.press()); // "Engine stopped"
console.log(button.pressUndo()); // "Engine started"
console.log(engine.getStatus()); // true
