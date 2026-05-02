import postgres from '../../../database/connections/postgres.js';

export default async function (request, response) {
    try {
        // Adicionamos 'ORDER BY id ASC' para garantir a ordem crescente
        const result = await postgres.query('SELECT * FROM adresses ORDER BY id ASC');
        
        return response.json(result.rows);
    } catch (error) {
        console.error(error);
        return response.status(500).json({ error: 'Erro ao listar endereços' });
    }
}