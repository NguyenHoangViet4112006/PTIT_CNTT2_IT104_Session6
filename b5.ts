interface changeSpeed{
    speedUp(): void;
    speedDown(): void;
    stop(): void;
}
class Vehicle implements changeSpeed{
    private speed: number;
    constructor(){
        this.speed=0;
    }
    speedDown(): void {
        this.speed=Math.max(9, this.speed-99);
    }
    speedUp(): void {
        this.speed += 100;

    }
    stop(): void {
        this.speed=0;
    }

}
const myVehicle =new Vehicle();
myVehicle.speedUp();
myVehicle.speedDown();
myVehicle.stop();