import modelColaborador from '../model/modelColaborador.js';

const controllerColaborador = {
    cadastrar: async (req, res) => {
        //desestruturar o objeto json
        const { nf, nome, idade, cidade, estado, bairro, id_usuario } = req.body;

        try {
            const [cadastro] = await modelColaborador.cadastrar(nf, nome, idade, cidade, estado, bairro, id_usuario);
            if (cadastro.affectedRows > 0) {
                return res.status(201).json({ msg: "Cadastro realizado com sucesso" });
            }
            else {
                return res.status(400).json({ msg: "Falha ao cadastrar" });
            }
        }
        catch (erro) {
            if (erro.errno === 1062) {
                return res.status(409).json({ msg: "Valores duplicados" });
            }
            console.log(erro);
            return res.status(500).json({ msg: "Erro no servidor" });
        }
    }
}
export default controllerColaborador;