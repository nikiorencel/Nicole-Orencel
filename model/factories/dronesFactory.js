import DronesMem from '../DAOs/dronesMem.js'
import ZonasMem from '../DAOs/zonasMem.js'
import ReportarDron from '../../casoDeUso/reportarDron.js'
import ListarDrones from '../../casoDeUso/listarDrones.js'

class DronesFactory {
    static crearCasosDeUso() {
        const dronesDAO = new DronesMem()
        const zonasDAO = new ZonasMem()

        const reportarDron = new ReportarDron(dronesDAO, zonasDAO)
        const listarDrones = new ListarDrones(dronesDAO)

        return {
            reportarDron,
            listarDrones
        }
    }
}

export default DronesFactory