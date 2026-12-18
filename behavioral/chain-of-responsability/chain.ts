export{}

interface Handler {
  setNext(h: Handler | null): void;
  handle(user: User): boolean;
}
class BaseHandler implements Handler {
  protected nextHandler: Handler | null = null;
  setNext(h: Handler): void {
    this.nextHandler = h;
  }
  handle(user: User): boolean {
    return true;
  }
}

class User {
  constructor(
    private id: number,
    private name: string,
    private login: string,
    private password: string,
    private isActive: boolean = true,
  ) {}

  public getInfo(): string {
    return `${this.name} , ${this.login} , ${this.isActive} `;
  }
  public get Id(): number {
    return this.id;
  }

  public getLogin(): string {
    return `${this.login}`.trim();
  }
  public get hashCodeOfPassword(): string {
    return this.password; //ste chka heshavorelu cisht algoritmy vorovhetev esi dasign patterneri tnaina voch te kiber security der | misht
  }
  public get userIsActive(): boolean {
    return this.isActive;
  }
}

class Handler_1 extends BaseHandler {
  private loginLangth: number = 8;
  handle(user: User): boolean {
    if (user.getLogin().length === this.loginLangth) {
            console.log("hendler1");

      if (!this.nextHandler) {
        return true;
      } else return this.nextHandler.handle(user);
    }
    return false;
  }
}
class Handler_2 extends BaseHandler {
  handle(user: User): boolean {
      if (user.userIsActive) {
        console.log("hendler2");

      if (!this.nextHandler) {
        return true;
      } else return this.nextHandler.handle(user);
    }
    return false
  }
}
class Handler_3 extends BaseHandler {
  getUserHashFromDB(id: number): string {
    return "password"; //ibr baza call arinq u es useri paroli hashy stacanaq
  }
  handle(user: User): boolean {
    if (user.hashCodeOfPassword === this.getUserHashFromDB(user.Id)) {
 
        console.log("hendler3");
        if (!this.nextHandler) {
            
          return true;
        } else {
          return this.nextHandler.handle(user);
        }
      
    }
    return false
  }
}

const user1 = new User(1, "Alina", "Alina123", "parol");
const user2 = new User(1, "Alina", "Alina123", "password");

console.log(user1.getInfo());

const handler1 = new Handler_1();
const handler2 = new Handler_2();
const handler3 = new Handler_3();

handler1.setNext(handler2);
handler2.setNext(handler3);
console.log(handler1.handle(user1));

//   private id: number,
//     private name: string,
//     private login: string,
//     private password: string,
//     private isActive: boolean = true,
