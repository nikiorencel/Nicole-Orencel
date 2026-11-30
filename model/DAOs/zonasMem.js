class ZonasMem {
    #zonas;

    constructor() {
        this.#zonas = [
            {
                idZona: "Z01",
                nombre: "Helipuerto",
                latitud: -34.6037,
                longitud: -58.3816,
                alturaMaxima: 150
            },
            {
                idZona: "Z02",
                nombre: "Hospital",
                latitud: -34.6060,
                longitud: -58.3850,
                alturaMaxima: 100
            },
            {
                idZona: "Z03",
                nombre: "Central eléctrica",
                latitud: -34.6095,
                longitud: -58.3920,
                alturaMaxima: 120
            },
            {
                idZona: "Z04",
                nombre: "Predio de seguridad",
                latitud: -34.5982,
                longitud: -58.3731,
                alturaMaxima: 80
            }
        ];
    }

    async listar() {
        return this.#zonas;
    }
}

export default ZonasMem;