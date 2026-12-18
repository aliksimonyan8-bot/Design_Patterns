interface ChatMediator {
  join(user: ChatUser): void;
  send(message: string, sender: ChatUser): void;
}

interface ChatUser {
  readonly name: string;
  setMediator(mediator: ChatMediator): void;
  say(message: string): void;
  receive(message: string, from: string): void;
}

class Chat implements ChatMediator {
  private users: ChatUser[] = [];

  join(user: ChatUser): void {
    this.users.push(user);
    user.setMediator(this);
  }

  send(message: string, sender: ChatUser): void {
    this.users.forEach((el) => {
      if (el !== sender) {
        el.receive(message, sender.name);
      }
    });
  }
}

class User implements ChatUser {
  private mediator?: ChatMediator;

  constructor(readonly name: string) {}

  say(message: string): void {
    if (this.mediator) {
      this.mediator.send(message, this);
    }
  }

  setMediator(mediator: ChatMediator): void {
    this.mediator = mediator;
  }

  receive(message: string, from: string): void {
    console.log(`new message from ${from}\n${message}`);
  }
}

const chat = new Chat();

const u1 = new User("Gagoy");
const u2 = new User("Lilit");
const u3 = new User("Avetic");

chat.join(u1);
chat.join(u2);
chat.join(u3);

 
u1.say("hi everyowe");

 
const u4 = new User("Meline");
chat.join(u4);

 
u4.say("i listen");