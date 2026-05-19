import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Login from './components/Login';
import Home from './components/Home';
import Cadastro from './components/CadastroUsuario';
import CadastroProduto from './components/CadastroProduto';
import ListarProdutos from './components/Produtos';
import EditarProduto from './components/EditarProduto';
import CadastroColaborador from './components/CadastroColaborador';
import RedefinirSenha from './components/ResetarSenha';

import RotaProtegida from './components/Protegida';
import CadastroUsuario from './components/CadastroUsuario';

function App() {

  const token = sessionStorage.getItem("token");

  return (
    <Router>
      <Routes>

        {/* Redirecionamento inicial */}
        <Route
          path="/"
          element={
            token
              ? <Navigate to="/home" />
              : <Navigate to="/login" />
          }
        />

        {/* Públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/resetar-senha" element={<RedefinirSenha />} />
        
        {/* ADMIN e USUARIO */}
        <Route
          path="/home"
          element={
            <RotaProtegida regrasPermitidas={["admin", "usuario"]}>
              <Home />
            </RotaProtegida>
          }
        />



        <Route
          path="/listar-produtos"
          element={
            <RotaProtegida regrasPermitidas={["usuarios"]}>
              <ListarProdutos />
            </RotaProtegida>
          }
        />

        {/* SOMENTE ADMIN */}
        <Route
          path="/cadastro"
          element={
            <RotaProtegida regrasPermitidas={["admin"]}>
              <Cadastro />
            </RotaProtegida>
          }
        />

        <Route
          path="/cadastrar-produto"
          element={
            <RotaProtegida regrasPermitidas={["admin"]}>
              <CadastroProduto />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarproduto/:id"
          element={
            <RotaProtegida regrasPermitidas={["admin"]}>
              <EditarProduto />
            </RotaProtegida>
          }
        />

        <Route
          path="/cadastrar-colaborador"
          element={
            <RotaProtegida regrasPermitidas={["admin"]}>
              <CadastroColaborador />
            </RotaProtegida>
          }
        />

        {/* Rota inválida */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;