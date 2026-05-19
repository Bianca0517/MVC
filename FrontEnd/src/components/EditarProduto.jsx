import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../css/cadastroUsuario.css';

const EditarProdutos = () => {
    const [nome, setNome] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [valor, setValor] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    const { id } = useParams();

    console.log(id);

    const navegar = useNavigate();

    useEffect(() => {
        const buscarProdutos = async () => {
            try {
                const resposta = await axios.get(`http://localhost:3001/produto/${id}`);
                console.log(resposta.data)

                if (resposta.status === 200) {
                    setNome(resposta.data[0].nome);
                    setQuantidade(resposta.data[0].quantidade);
                    setValor(resposta.data[0].valor);
                }
            } catch (erro) {
                console.error('Erro ao buscar dados:',erro);
                setErro("Erro ao carregar os produtos.");
            } finally {
                setCarregando(false);
            }
        };

        buscarProdutos();
    }, [id]);

    const handleEnviarFormulario = async (e) => {
        e.preventDefault();

        if (!nome || !quantidade || !valor) {
            alert('Todos os campos devem ser preenchidos!');
            return;
        }
        const produto = {
            nome,
            quantidade,
            valor,
        };

        try {
            const resposta = await axios.put(`http://localhost:3001/produto/${id}`, produto);
            if (resposta.status === 201) {
                alert('Produto atualizado com sucesso!');
                navegar('/listar-produtos');
            }
        } catch (erro) {
            console.error('Erro ao atualizar', erro);
            alert('Erro ao atualizar produto.');
        }
    };

    if (carregando) return <div>Carregando produtos...</div>;
    if (erro) return <div>{erro}</div>;

    return (
        <div className="form-container">
            <div className="form-wrapper">
                <h2>EDIÇÃO DE PRODUTOS</h2>
                <form onSubmit={handleEnviarFormulario}>
                    <div>
                        <label>Nome:</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Quantidade:</label>
                        <input
                            type="number"
                            value={quantidade}
                            onChange={(e) => setQuantidade(e.target.value)}
                            required
                            min="0"
                        />
                    </div>

                    <div>
                        <label>Valor:</label>
                        <input
                            type="number"
                            value={valor}
                            onChange={(e) => setValor(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Atualizar</button>
                </form>

                <div>
                    <button onClick={() => navegar('/login')}>Voltar</button>
                </div>
            </div>
        </div>
    );
};
export default EditarProdutos;