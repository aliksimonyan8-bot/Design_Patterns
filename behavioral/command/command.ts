export{}

interface Command {
  execute(): string;
  undo(): string;
}
class Engine {
  constructor(private isRunning: boolean = false) {}
  start(): string {
    if (this.isRunning) {
      return "Engine is already running";
    }
    this.isRunning = true;
    return "Engine started";
  }
  stop(): string {
    if (this.isRunning) {
      this.isRunning = false;
      return "Engine stopped";
    }
    return "Engine is already off";
  }
  getStatus(): boolean {
    return this.isRunning;
  }
}
class StartEngineCommand implements Command {
constructor(private engine: Engine) {}
    execute(): string {
    return this.engine.start();
  }

  undo(): string {
    return this.engine.stop();
  }
}

class StopEngineCommand implements Command {
constructor(private engine: Engine) {}

  execute(): string {
    return this.engine.stop();
  }

  undo(): string {
    return this.engine.start();
  }
}
class CarButton {
  private currentCommand?: Command;
  private lastExecutedCommand?: Command;

  setCommand(command: Command): void {
    this.currentCommand = command;
  }

  press(): string {
    if (!this.currentCommand) {
      return "No command assigned";
    }
    const result = this.currentCommand.execute();
    this.lastExecutedCommand = this.currentCommand;
    return result;
  }

  pressUndo(): string {
    if (!this.lastExecutedCommand) {
      return "Nothing to undo";
    }
    return this.lastExecutedCommand.undo();
}
}