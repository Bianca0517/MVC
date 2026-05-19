import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../css/cadastroUsuario.css';

function CadastrarProdutos() {
  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [valor, setValor] = useState('');
  const [codigo, setCodigo] = useState('');
  


  const navegar = useNavigate();

  const handleEnviarFormulario = async (e) => {
    e.preventDefault();

    if (!nome || !quantidade || !valor || !codigo ) {
      alert('Todos os campos devem ser preenchidos!');
      return;
    }

    const produto = {
      nome,
      quantidade,
      valor,
      codigo
    };

    try {
      const resposta = await axios.post('http://localhost:3001/produto', produto);
      if (resposta.status === 201) {
        alert('Produto cadastrado com sucesso!');
        setNome('');
        setQuantidade('');
        setValor('');
        setCodigo('');
        navegar('/listar-produtos');
      }
    } catch (erro) {
      console.error('Erro no cadastro', erro);
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2>CADASTRO DE PRODUTOS</h2>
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

          <div>
            <label>Código:</label>
            <input
              type="text"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              required
            />
          </div>
          <button type="submit">Cadastrar</button>
        </form>

        <div>
          <button onClick={() => navegar('/login')}>Voltar</button>
        </div>
      </div>
    </div>
  );
};
export default CadastrarProdutos;