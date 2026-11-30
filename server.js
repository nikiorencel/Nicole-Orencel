
import express from 'express'
import DronesFactory from './model/factories/dronesFactory.js'
import DronesController from './controlador/drones.js'
import RouterDrones from './router/drones.js'

class Server {
    #port = null
    #routerDrones = null

    constructor(port) {
        this.#port = port

        const casosDeUso = DronesFactory.crearCasosDeUso()
        const controladorDrones = new DronesController(
            casosDeUso.reportarDron,
            casosDeUso.listarDrones
        )

        this.#routerDrones = new RouterDrones(controladorDrones)
    }

    start() {
        const app = express()

        app.use(express.json())

        app.use('/drones', this.#routerDrones.config())

        const server = app.listen(this.#port, () =>
            console.log(`Servidor express escuchando en http://localhost:${this.#port}`)
        )

        server.on('error', error =>
            console.log(`Error en servidor: ${error.message}`)
        )
    }
}

export default Server
