import express from 'express';
import conexao from '../config/db.js';
import routers from './rotas/routers.js';
import cors from 'cors';
import verificarToken from '../src/middlewares/token.js';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';

const app = express();
//Middlewares

app.use(express.json());
app.use(cors()); //biblioteca para permitir a comunicação http de servidores externos (web)
//Verificação de token nas rotas da API
const swaggerDocument = YAML.load('./src/swagger.yaml');
//Swagger
app.use(
    '/docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);
app.use('/api', verificarToken);
app.use(routers);

conexao.query("select 1")
.then(() =>{
    console.log("sucesso")
    app.listen(3001, ()=>{
        console.log("servidor rodando na url:http://localhost:3001")
        console.log("swagger rodando na url:http://localhost:3001/docs")
    });
})
.catch(erro => console.log("falha na conexão \n" + erro));