import conexao from '../../config/db.js';

const modelProduto = {
    cadastrar: async (nome, quantidade, valor, codigo) => {

        try {
            const resultado = await conexao.query("INSERT INTO produtos (nome, quantidade, valor, codigo) VALUES (?,?,?,?)", [nome, quantidade, valor, codigo]);
            return resultado;
        } catch (erro) {
            throw erro;
        }
    },

    listar: async () => {
        try {
            const [resultado] = await conexao.query("SELECT id, nome, quantidade, valor, codigo FROM produtos ");
            return resultado;
        } catch (erro) {
            throw erro;
        }
    },
    atualizar: async (nome, quantidade, valor, id) => {
        try {
            const [resultado] = await conexao.query("UPDATE produtos SET nome = ?, quantidade = ?, valor = ? WHERE id = ?", [nome, quantidade, valor, id]);
            return [resultado];
        } catch (erro) {
            throw erro;
        }
    },
    deletar: async (id) => {
        try {
            const resultado = await conexao.query("DELETE FROM produtos WHERE id = ?", [id]);
            return resultado;
        } catch (erro) {
            throw erro;
        }
    },
    listarPorId: async (id) => {
        try {
            const [resultado] = await conexao.query("SELECT nome, quantidade, valor FROM produtos WHERE id= ?", [id]);
            return resultado;
        }
        catch (erro) {
            throw erro;
        }
    },

    pesquisarProdutos: async (nome) => {

        console.log(nome)
        
        try {
            nome = nome.toLowerCase().trim();

            const [resultado] = await conexao.query(
                `SELECT id, nome, quantidade, valor, codigo 
                    FROM produtos WHERE nome LIKE ?     
                        ORDER BY nome ASC`, 
                            [`%${nome}%`]
            );
            
            return resultado;

        } catch (erro) {
            throw erro;
        }
    }
}

export default modelProduto;