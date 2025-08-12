interface changeSpeed {
    speedUp(): void;
    slowDown(): void;
    stop(): void;
}
class Vehicle implements changeSpeed {
    private speed: number;
    constructor() {
    this.speed = 0;
    }
    speedUp(): void {
    this.speed += 10;
    console.log(`Tăng tốc: ${this.speed} km/h`);
    }
    slowDown(): void {
    this.speed = Math.max(0, this.speed - 5);
    console.log(`Giảm tốc: ${this.speed} km/h`);
    }
    stop(): void {
    this.speed = 0;
    console.log(`Dừng lại: ${this.speed} km/h`);
    }
}
class Student {
    private id: number;
    private name: string;
    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }
    getId(): number {
        return this.id;
    }
    getName(): string {
        return this.name;
    }
}
let allStudents: Student[] = [];
class Classroom {
    students: Student[] = [];
    showStudents(): void {
        console.log("📋 Danh sách học sinh trong lớp:");
        this.students.forEach((student) => {
        console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
    });
    }
    addStudent(student: Student): void {
        this.students.push(student);
    }
    filterStudent(id: number): Student | undefined {
        return this.students.find((student) => student.getId() === id);
    }
    addStudentInClass(id: number): void {
        const index = allStudents.findIndex((student) => student.getId() === id);
        if (index !== -1) {
            const student = allStudents[index];
            this.addStudent(student);
            allStudents.splice(index, 1); // Xóa khỏi mảng allStudents
            } else {
                console.log(`❌ Không tìm thấy học sinh với ID: ${id}`);
            }
        }
}
const myVehicle = new Vehicle();
myVehicle.speedUp();
myVehicle.slowDown();
myVehicle.stop();
allStudents.push(new Student(1, "An"));
allStudents.push(new Student(2, "Bình"));
allStudents.push(new Student(3, "Cường"));
allStudents.push(new Student(4, "Dũng"));
allStudents.push(new Student(5, "Hà"));
allStudents.push(new Student(6, "Lan"));

const classA = new Classroom();
const classB = new Classroom();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);

classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
console.log("A:");
classA.showStudents();
console.log("B:");
classB.showStudents();