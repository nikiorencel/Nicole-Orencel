class DronesMem {
    #drones;

    constructor() {
        this.#drones = [];
    }

    async guardar(dron) {
        const indice = this.#drones.findIndex(
            d => d.id === dron.id
        );

        if (indice === -1) {
            this.#drones.push(dron);
        } else {
            this.#drones[indice] = dron;
        }

        return dron;
    }

    async listar() {
        return this.#drones;
    }
}

export default DronesMem;