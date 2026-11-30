class ListarDrones {
    #dronesDAO;

    constructor(dronesDAO) {
        this.#dronesDAO = dronesDAO
    }

    async ejecutar() {
        return await this.#dronesDAO.listar()
    }
}

export default ListarDrones