"use strict";
// Implement the Car class
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// Create an instance of Car
const myCar = new Car("Toyota", "Camry", 2024);
// Call the start method
myCar.start();
