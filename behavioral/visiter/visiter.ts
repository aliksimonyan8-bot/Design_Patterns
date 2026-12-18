interface Student {
    getName():string
  accept(teacher: Teacher): string;
}

interface Teacher {
    getName():string
  visitVisualStudent(student: VisualStudent): string;
  visitPracticalStudent(student: PracticalStudent): string;
}
class VisualStudent implements Student {
  constructor(private name: string) {}

  accept(teacher: Teacher): string {
    return `${teacher.visitVisualStudent(this)} \n yes haskaca ynker ${teacher.getName()}`;
  }

  getName(): string {
    return `${this.name}`;
  }
}
class PracticalStudent implements Student {
  constructor(private name: string) {}

  accept(teacher: Teacher): string {
    return `${teacher.visitPracticalStudent(this)} \n yes haskaca ynker ${teacher.getName()}`;
  }
  getName(): string {
    return `${this.name}`;
  }
}
class MathLectuarTeacher implements Teacher {
  constructor(private name: string) {}
  visitVisualStudent(student: VisualStudent): string {
    return `bacatrum em xndiry  ${student.getName()}-in tesoghakan orinakov`;
  }
  visitPracticalStudent(student: PracticalStudent): string {
    return `bacatrum em ${student.getName()}-in xndir lucelov`;
  }
  getName():string{
    return this.name;
  }
}

const teacherInMat = new MathLectuarTeacher("Ashotyan");
const cilde1 = new VisualStudent("Garegin");
const cilde2 = new PracticalStudent("Alisa");


console.log(cilde1.accept(teacherInMat));


console.log(cilde2.accept(teacherInMat));


// hima yndlaynum em mtav cragravorman dasaxosy Urusyan

class ProgramingTeacher implements Teacher{
    constructor(private name:string){

    }
    visitPracticalStudent(student: PracticalStudent): string {
        return `bacatrum em ${student.getName()}-in code grelov`;
    }
    visitVisualStudent(student: VisualStudent): string {
        return `bacatrum em ${student.getName()}-in xndzornerov`;
    }
    getName(): string {
        return this.name;
    }
}
const teacherInJava = new ProgramingTeacher("Bashinjaghyan");


console.log(cilde1.accept(teacherInJava));
console.log(cilde2.accept(teacherInJava));



