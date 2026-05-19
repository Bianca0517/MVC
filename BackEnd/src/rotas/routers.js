import express from 'express';
import controllerRaiz from '../controller/controllerRoot.js';
import controllerUsuario from '../controller/controllerUsuario.js';
import controllerProduto from '../controller/controllerProduto.js';
import controllerColaborador from '../controller/controllerColaborador.js';

const router = express.Router();

//Rota raiz
router.get('/', controllerRaiz.raiz);
//Rota cadastrar
router.post('/usuario', controllerUsuario.cadastrar);
//Rota validar login
router.post('/login', controllerUsuario.login);

//Rotas para produto
//Cadastro
router.post('/produto', controllerProduto.cadastrar);
//Listar
router.get('/produto', controllerProduto.listar);
//Pesquisar produto
router.get('/produto/pesquisar', controllerProduto.pesquisarProdutos);
//Listar por ID
router.get('/produto/:id',controllerProduto.listarPorId);
//Atualizar
router.put('/produto/:id', controllerProduto.atualizar);
//Deletar
router.delete('/produto/:id', controllerProduto.deletar);

//Rotas para colaborador
router.post('/api/colaborador', controllerColaborador.cadastrar);

//JWT - JSON WEB TOKEN
//AUTENTICAÇÃO E AUTORIZAÇÃO

//HEADER, PAYLOD, SIGNATURE
//HS256
//RS256

export default router;