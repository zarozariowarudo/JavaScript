class Car
{
    model;
    year;
    color;
    speed;
    constructor(model, year, color)
    {
        this.model = model;
        this.year = year;
        this.color = color;
    }
    print()
    {
        console.log(`Car : ${this.model}, ${this.year}, 
            ${this.color}`);
    }
    setSpeed(value)
    {
        if (value < 0) return;
        this.speed = value;
    }
    set Speed(value)
    {
        if (value < 0) return;
        this.speed = value;
    }
    getSpeed()
    {
        console.log(this.speed);
    }
    get Speed()
    {
        return this.speed;
    }
    paint(color)
    {
        this.color = color;
    }
}

class Police extends Car
{
    constructor(model, year, color, volume)
    {
        super(model, year, color);
        this.volume = volume;
    }
    beep()
    {
        console.log("Beep ... beep ... beep");
    }
    print()
    {
        super.print;
        console.log(`Sound volume : ${this.volume}`);
    }

}

const car = new Car("ford siera", 1986, "gray");
car.setSpeed(150);
console.log(`Speed: ${car.getSpeed()}`);
car.print();
car.Speed = 15;

let police = new PoliceCar("Toyota", 2022, "white", 500)
police.paint("Pink");
