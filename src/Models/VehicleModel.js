class VehicleModel {
    constructor() {
        this.vehicles = []
    }
    getAll() {
        return this.vehicles
    }
    create(brand, model, year) {
        const vehicle = {
            id: Date.now().toString(),
            brand,
            model,
            year,
            available: true
        }
        this.vehicles.push(vehicle)
        return vehicle
    }
    findById(id) {
        return this.vehicles.find(v => v.id === id)
    }
    delete() {
        this.vehicles.pop();
        return this.vehicles;
    }

    update(brand, model, year) {
        const vehicle = { brand, model, year }

    }
}

module.exports = new VehicleModel();