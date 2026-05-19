import modelProduto from '../model/modelProduto.js';

const controllerProduto = {
    cadastrar: async (req, res) => {
        //desestruturar o objeto json
        const { nome, quantidade, valor, codigo } = req.body;

        try {
            const [cadastro] = await modelProduto.cadastrar(nome, quantidade, valor, codigo);
            if (cadastro.affectedRows > 0) {
                return res.status(201).json({ msg: "Cadastro realizado com sucesso" });
            }
            else {
                return res.status(400).json({ msg: "Falha ao cadastrar" });
            }
        }
        catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },

    listar: async (req, res) => {
        try {
            const consulta = await modelProduto.listar();

            console.log(consulta);

            return res.status(200).json(consulta);
        } catch (erro) {
            console.log(erro);
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },
    atualizar: async (req, res) => {
        const { id } = req.params;
        const { nome, quantidade, valor } = req.body;
        try {
            if (!nome || !quantidade || !valor) {
                return res.status(400).json({ msg: "Dados inválidos" });
            }
            const [resultado] = await modelProduto.atualizar(id, nome, quantidade, valor);
            if (resultado.affectedRows > 0) {
                return res.status(200).json({ msg: "Campos editados com sucesso" });
            }
            else {
                return res.status(400).json({ msg: "Falha ao editar" });
            }

        } catch (erro) {
            console.log(erro);
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },
    deletar: async (req, res) => {
        const { id } = req.params;
        try {
            const [deletar] = await modelProduto.deletar(id);
            if (deletar.affectedRows > 0) {
                return res.status(204).send();
            }
            else {
                return res.status(400).json({ msg: "Falha ao deletar" });
            }
        } catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },
    listarPorId: async (req, res) => {
        const { id } = req.params;

        console.log(req.params);
        try {
            const obj = await modelProduto.listarPorId(id);

            console.log(obj);

            return res.status(200).json(obj);
        }
        catch (erro) {
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    },
    pesquisarProdutos: async (req, res) => {
        try {
            const { nome } = req.query;

            if (!nome) {
                return res.status(400).json({mensagem: 'Informe um nome'});
            }
            else{
                const produtos = await modelProduto.pesquisarProdutos(nome);

                console.log(produtos);

                res.status(200).json(produtos);
            }

        } catch (erro) {
            res.status(500).json({ mensagem: 'Erro ao pesquisar produtos' });
        }
    }
};

export default controllerProduto;