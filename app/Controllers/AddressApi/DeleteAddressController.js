import postgres from '../../../database/connections/postgres.js';

export default async function (request, response) {
    try {
        // Captura o ID da URL (ex: o '1' em /addresses/1)
        const { id } = request.params;

        // Executa o comando SQL para remover o registro
        const result = await postgres.query(
            'DELETE FROM adresses WHERE id = $1',
            [id]
        );

        // Se nenhum registro foi afetado, o ID não existia
        if (result.rowCount === 0) {
            return response.status(404).json({ error: "Endereço não encontrado" });
        }

        // Retorna status 204 (Sucesso, sem conteúdo no corpo)
        return response.status(204).send();
    } catch (error) {
        console.error(error);
        return response.status(500).json({ error: "Erro ao deletar endereço" });
    }
}