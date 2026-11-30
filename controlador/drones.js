
class DronesController {
    #reportarDron = null
    #listarDrones = null

    constructor(reportarDron, listarDrones) {
        this.#reportarDron = reportarDron
        this.#listarDrones = listarDrones
    }

    reportar = async (req, res) => {
        try {
            const resultado = await this.#reportarDron.ejecutar(req.body)

            if (!resultado.guardado) {
                res.status(400).json(resultado)
            } else {
                res.status(200).json(resultado)
            }
        } catch (error) {
            res.status(500).json({ mensaje: 'Error interno del servidor' })
        }
    }

    listar = async (req, res) => {
        try {
            const drones = await this.#listarDrones.ejecutar()
            res.status(200).json(drones)
        } catch (error) {
            res.status(500).json({ mensaje: 'Error interno del servidor' })
        }
    }
}

export default DronesController
