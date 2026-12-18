"use strict";
class Chat {
    users = [];
    join(user) {
        this.users.push(user);
        user.setMediator(this);
    }
    send(message, sender) {
        this.users.forEach((el) => {
            if (el !== sender) {
                el.receive(message, sender.name);
            }
        });
    }
}
class User {
    name;
    mediator;
    constructor(name) {
        this.name = name;
    }
    say(message) {
        if (this.mediator) {
            this.mediator.send(message, this);
        }
    }
    setMediator(mediator) {
        this.mediator = mediator;
    }
    receive(message, from) {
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
// Հաղորդագրությունը կհասնի Անիին և Դավթին, բայց ոչ Արամին
u1.say("hi everyowe");
// Ավելացնում ենք 4-րդ մասնակցին
const u4 = new User("Meline");
chat.join(u4);
// Մելինեի գրածը կհասնի Արամին, Անիին և Դավթին
u4.say("i listen");
