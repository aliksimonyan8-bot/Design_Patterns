"use strict";
class BaseHandler {
    nextHandler = null;
    setNext(h) {
        this.nextHandler = h;
    }
    handle(user) {
        return true;
    }
}
class User {
    id;
    name;
    login;
    password;
    isActive;
    constructor(id, name, login, password, isActive = true) {
        this.id = id;
        this.name = name;
        this.login = login;
        this.password = password;
        this.isActive = isActive;
    }
    getInfo() {
        return `${this.name} , ${this.login} , ${this.isActive} `;
    }
    get Id() {
        return this.id;
    }
    getLogin() {
        return `${this.login}`.trim();
    }
    get hashCodeOfPassword() {
        return this.password; //ste chka heshavorelu cisht algoritmy vorovhetev esi dasign patterneri tnaina voch te kiber security der | misht
    }
    get userIsActive() {
        return this.isActive;
    }
}
class Handler_1 extends BaseHandler {
    loginLangth = 8;
    handle(user) {
        if (user.getLogin().length === this.loginLangth) {
            console.log("hendler1");
            if (!this.nextHandler) {
                return true;
            }
            else
                return this.nextHandler.handle(user);
        }
        return false;
    }
}
class Handler_2 extends BaseHandler {
    handle(user) {
        if (user.userIsActive) {
            console.log("hendler2");
            if (!this.nextHandler) {
                return true;
            }
            else
                return this.nextHandler.handle(user);
        }
        return false;
    }
}
class Handler_3 extends BaseHandler {
    getUserHashFromDB(id) {
        return "password"; //ibr baza call arinq u es useri paroli hashy stacanaq
    }
    handle(user) {
        if (user.hashCodeOfPassword === this.getUserHashFromDB(user.Id)) {
            console.log("hendler3");
            if (!this.nextHandler) {
                return true;
            }
            else {
                return this.nextHandler.handle(user);
            }
        }
        return false;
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
