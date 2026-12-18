export {};
//  uzum em  footboli hashivy cuyc tam 3 teghov TV  Ekran online
// indz petq a yndhameny mi state
//

type Team = "ourteam" | "yourteam";

interface MatchSnapshot {
  ourScore: number;
  yourScore: number;
  minute: number;
}

class GameState {
  private static instance: GameState | null = null;

  private ourScore: number = 0;
  private yourScore: number = 0;
  private minute: number = 0;

  private constructor() {}

  static getInstance(): GameState {
    if (!GameState.instance) GameState.instance = new GameState();
    return GameState.instance;
  }

  scoreGoal(team: Team): void {
    if (team === "ourteam") {
      this.ourScore++;
    } else {
      this.yourScore++;
    }
  }

  tickMinute(minutes: number = 1): void {
    if (minutes < 0) {
      throw new RangeError("Minutes cannot be negative");
    }
    this.minute += minutes;
  }

  getState(): MatchSnapshot {
    return {
      ourScore: this.ourScore,
      yourScore: this.yourScore,
      minute: this.minute,
    };
  }
} 