'use strict';

class Student {
  constructor(firstName, lastName, birthYear, grades = []) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.birthYear = birthYear;
    this.grades = grades;
    this.attendance = new Array(25);
    this.attendanceIndex = 0; 
  }

  getAge() {
    const currentYear = new Date().getFullYear();
    return currentYear - this.birthYear;
  }

  getAverageGrade() {
    if (this.grades.length === 0) return 0;
    const sum = this.grades.reduce((acc, g) => acc + g, 0);
    return sum / this.grades.length;
  }

  present() {
    if (this.attendanceIndex < 25) {
      this.attendance[this.attendanceIndex] = true;
      this.attendanceIndex++;
    } else {
      console.log("Відвідуваність вже заповнена!");
    }
  }

  absent() {
    if (this.attendanceIndex < 25) {
      this.attendance[this.attendanceIndex] = false;
      this.attendanceIndex++;
    } else {
      console.log("Відвідуваність вже заповнена!");
    }
  }

  getAverageAttendance() {
    const filled = this.attendance.slice(0, this.attendanceIndex);
    if (filled.length === 0) return 0;
    const presentCount = filled.filter(val => val === true).length;
    return presentCount / filled.length;
  }

  summary() {
    const avgGrade = this.getAverageGrade();
    const avgAttendance = this.getAverageAttendance();

    if (avgGrade > 90 && avgAttendance > 0.9) {
      return "Молодець!";
    } else if (avgGrade > 90 || avgAttendance > 0.9) {
      return "Ти - легенда";
    } else {
      return "Редиска!";
    }
  }
}

const student1 = new Student("Іван", "Петренко", 2005, [100, 90, 90, 90]);
const student2 = new Student("Оля", "Шевченко", 2006, [70, 100, 70, 60]);
const student3 = new Student("Максим", "Коваль", 2004, [100, 100, 100, 100]);

student1.present();
student1.present();
student1.present();

student2.present();
student2.absent();
student2.absent();

student3.absent();
student3.present();
student3.absent();

console.log(`${student1.firstName} ${student1.lastName}, вік: ${student1.getAge()}`);
console.log("Середня оцінка:", student1.getAverageGrade());
console.log("Відвідуваність:", student1.getAverageAttendance());
console.log("Summary:", student1.summary());

console.log("\n");

console.log(`${student2.firstName} ${student2.lastName}, вік: ${student2.getAge()}`);
console.log("Середня оцінка:", student2.getAverageGrade());
console.log("Відвідуваність:", student2.getAverageAttendance());
console.log("Summary:", student2.summary());

console.log("\n");

console.log(`${student3.firstName} ${student3.lastName}, вік: ${student3.getAge()}`);
console.log("Середня оцінка:", student3.getAverageGrade());
console.log("Відвідуваність:", student3.getAverageAttendance());
console.log("Summary:", student3.summary());
