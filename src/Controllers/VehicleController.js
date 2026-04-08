const VehicleModel = require("../Models/VehicleModel")

class VehicleController {
    list(req, res) {
        const vehicles = VehicleModel.getAll()
        res.render("vehicles", { vehicles })
    }

    create(req, res) {
        const { brand, model, year } = req.body
        VehicleModel.create(brand, model, year)
        res.redirect("/vehicles")
    }

    delete(req, res) {
        VehicleModel.delete(this)
        res.redirect("/vehicles")
    }

    update(req, res) {
        const { id } = req.params;
        // 2. Pegamos os novos dados do formulário
        const { brand, model, year } = req.body;

        // 3. Procuramos o índice (a posição) do veículo que tem esse ID
        const index = VehicleModel.vehicles.findIndex(v => v.id == id);

        // 4. Verificamos se o veículo realmente existe
        if (index !== -1) {
            // Atualizamos o item na array mantendo o ID original
            VehicleModel.vehicles[index] = {
                id: VehicleModel.vehicles[index].id, // Mantém o ID atual
                brand,
                model,
                year
            };

            res.redirect("/vehicles");
        }
    }
}

module.exports = new VehicleController()