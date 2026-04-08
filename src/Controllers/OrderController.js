const OrderModel = require("../Models/OrderModel")
const ClientModel = require("../Models/ClientModel")
const VehicleModel = require("../Models/VehicleModel")

class OrderController {
    list(req, res) {
        const ordersRaw = OrderModel.orders; // Lista só com IDs
        const clients = ClientModel.clients;
        const vehicles = VehicleModel.vehicles;

        // Criamos uma nova lista de pedidos "ricos" em detalhes
        const ordersPopulated = ordersRaw.map(order => {
            return {
                id: order.id,
                // Encontra o objeto do cliente que tem o ID salvo no pedido
                client: clients.find(c => c.id == order.clientId),
                // Encontra o objeto do veículo que tem o ID salvo no pedido
                vehicle: vehicles.find(v => v.id == order.vehicleId)
            };
        });

        res.render("orders", {
            orders: ordersPopulated,
            clients,
            vehicles
        });
    }
    create(req, res) {
        const { clientId, vehicleId } = req.body;

        // 1. Cria o pedido
        OrderModel.create(clientId, vehicleId);

        // 2. Encontra o índice do veículo (Correção do findIndex)
        const index = VehicleModel.vehicles.findIndex(v => v.id == vehicleId);

        // 3. Verifica se o veículo existe e atualiza apenas o 'available'
        if (index !== -1) {
            // Usamos o operador spread (...) para manter todos os dados (marca, modelo, etc)
            // e apenas sobrescrever o available
            VehicleModel.vehicles[index] = {
                ...VehicleModel.vehicles[index],
                available: false
            };

            res.redirect("/orders");
        }
    }
}
module.exports = new OrderController()