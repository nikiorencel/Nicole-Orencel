class ReportarDron {
    #dronesDAO;
    #zonasDAO;

    constructor(dronesDAO, zonasDAO) {
        this.#dronesDAO = dronesDAO
        this.#zonasDAO = zonasDAO
    }

    distanciaGPS(lat1, lon1, lat2, lon2) {
        const R = 6371000
        const dLat = (lat2 - lat1) * Math.PI / 180
        const dLon = (lon2 - lon1) * Math.PI / 180
        const lat1Rad = lat1 * Math.PI / 180
        const lat2Rad = lat2 * Math.PI / 180

        const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1Rad) * Math.cos(lat2Rad) *
            Math.sin(dLon / 2) ** 2

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

        return R * c
    }

    validar(dron) {
        return dron &&
            typeof dron.id === 'string' &&
            /^[a-zA-Z0-9]{6}$/.test(dron.id) &&
            typeof dron.latitud === 'number' &&
            Number.isFinite(dron.latitud) &&
            dron.latitud >= -90 &&
            dron.latitud <= 90 &&
            typeof dron.longitud === 'number' &&
            Number.isFinite(dron.longitud) &&
            dron.longitud >= -180 &&
            dron.longitud <= 180 &&
            typeof dron.altura === 'number' &&
            Number.isFinite(dron.altura) &&
            dron.altura >= 0
    }

    async ejecutar(dron) {
        if (!this.validar(dron)) {
            return { guardado: false }
        }

        const nuevoDron = {
            id: dron.id,
            latitud: dron.latitud,
            longitud: dron.longitud,
            altura: dron.altura,
            fechaActualizacion: new Date()
        }

        await this.#dronesDAO.guardar(nuevoDron)

        const zonas = await this.#zonasDAO.listar()
        let alerta = null
        let distanciaMinima = Infinity

        for (const zona of zonas) {
            const distancia = this.distanciaGPS(
                dron.latitud,
                dron.longitud,
                zona.latitud,
                zona.longitud
            )

            if (
                distancia < 120 &&
                dron.altura < zona.alturaMaxima &&
                distancia < distanciaMinima
            ) {
                distanciaMinima = distancia

                alerta = {
                    idZona: zona.idZona,
                    nombre: zona.nombre,
                    distanciaGPS: distancia,
                    altura: dron.altura
                }
            }
        }

        return {
            guardado: true,
            alerta: alerta
        }
    }
}

export default ReportarDron