import postgres from '../../../database/connections/postgres.js';

export default async function (request, response) {
    try {
        // Pegamos 'name' em vez de 'street'
        const { name, district, city } = request.body;

        const result = await postgres.query(
            'INSERT INTO adresses (name, district, city) VALUES ($1, $2, $3) RETURNING *',
            [name, district, city] // As variáveis aqui precisam bater com as de cima
        );

        return response.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        return response.status(500).json({ error: error.message });
    }
}