
import express from 'express'

class RouterDrones {
    #router = null
    #controladorDrones = null

    constructor(controladorDrones) {
        this.#controladorDrones = controladorDrones
    }

    config() {
        this.#router = express.Router()

        this.#router.post('/', this.#controladorDrones.reportar)
        this.#router.get('/', this.#controladorDrones.listar)

        return this.#router
    }
}

export default RouterDrones
