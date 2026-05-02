import postgres from '../../../database/connections/postgres.js';

export default async function (request, response) {
    try {
        const { id } = request.params;

        const result = await postgres.query(
            'SELECT * FROM adresses WHERE id = $1',
            [id]
        );

        return response.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        return response.status(500).json({ error: 'Erro ao buscar endereço' });
    }
}