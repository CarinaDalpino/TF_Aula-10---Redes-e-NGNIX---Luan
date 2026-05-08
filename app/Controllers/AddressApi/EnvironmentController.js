class EnvironmentController {

    async index(req, res) {

        const isDocker = process.env.IS_DOCKER === 'true';

        return res.json({

            environment: isDocker ? 'docker' : 'local',

            database: {
                host: process.env.POSTGRES_HOST,
                port: Number(process.env.POSTGRES_PORT)
            },

            web: {
                host: process.env.NODE_WEB_HOST || 'localhost',
                port: isDocker ? 8080 : Number(process.env.NODE_WEB_PORT)
            }

        });

    }

}

export default new EnvironmentController();