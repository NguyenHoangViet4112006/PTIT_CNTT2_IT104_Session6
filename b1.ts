abstract class Shape{
    protected name: string;
    constructor(name: string){
        this.name=name;
    }
    getName(): string{
        return this.name;
    }
    abstract getSize(): string;
}
class Rectangle extends Shape{
    private width: number;
    private height: number;
    constructor(name: string, width: number, height: number){
        super(name);
        this.width=width;
        this.height=height;
    }
    getSize(): string{
        return `chieu rong ${this.width} chieu cao ${this.height}`
    }
}