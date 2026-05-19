import conexao from '../../config/db.js';

const colaboradorModel = {

    cadastrar: async (nf, nome, idade, cidade, estado, bairro, id_usuario) => {

        try {
            const resultado = await conexao.query("INSERT INTO colaborador (nf, nome, idade, cidade, estado, bairro, id_usuario) VALUES (?,?,?,?,?,?,?)", [nf, nome, idade, cidade, estado, bairro,id_usuario]);
            return resultado;
        } catch (erro) {
            throw erro;
        }
    }
}
export default colaboradorModel;