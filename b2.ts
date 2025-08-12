abstract class Job{
    protected type: string;
    constructor(type: string){
        this.type=type;
    }
    printType(): void{
        console.log(this.type);
    }
    abstract calculateSalary(): number;
}
class fullTimeJob extends Job{
    constructor(){
        super("full time");
    }
    calculateSalary(): number{
        return 10000000;
    }
}
class partTimeJob extends Job{
    private workingHour: number;
    constructor(workingHour: number){
        super("part time");
        this.workingHour=workingHour;
    }
    calculateSalary(): number {
        return this.workingHour * 30000
    }
}
const fulltime = new FullTimeJob();
const parttime = new PartTimeJob(80);
fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary().toLocaleString()} VND`);
parttime.printType();
console.log(`Lương: ${parttime.calculateSalary().toLocaleString()} VND`);