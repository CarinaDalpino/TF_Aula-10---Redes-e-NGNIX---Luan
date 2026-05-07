class EnvironmentController {

    async index(req, res) {

        const isDocker = process.env.IS_DOCKER === 'true';

        return res.json({

            mensagem: "TF Aula 10 - API REST com Node, Docker, PostgreSQL e Nginx 🚀",

            ambiente: isDocker ? 'docker' : 'local',

            node: {
                host: process.env.NODE_WEB_HOST || 'localhost',
                port: process.env.NODE_WEB_PORT || 3000
            },

            postgres: {
                host: process.env.POSTGRES_HOST,
                port: process.env.POSTGRES_PORT,
                database: process.env.POSTGRES_DB
            }
        });

    }

}

export default new EnvironmentController();