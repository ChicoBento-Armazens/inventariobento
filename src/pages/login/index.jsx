import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../images/logo.png";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader/index.jsx";
import MainFooter from "../shared/MainFooter/index.jsx";

function Login() {
  const navigate = useNavigate();

  // Estados para guardar o que o usuário digita
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Estados para controle de interface (carregamento e erros)
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Função disparada ao enviar o formulário
  const handleLogin = async (e) => {
    e.preventDefault(); // Evita que a página recarregue
    setError("");
    setLoading(true);

    try {
      // Busca os usuários no json-server
      const res = await fetch("http://localhost:3001/users");
      
      if (!res.ok) {
        throw new Error("Erro ao conectar com o servidor.");
      }

      let data = await res.json();
      
      // Proteção caso o json-server retorne um objeto em vez de array
      const users = Array.isArray(data) ? data : data.users || [];

      // Procura se existe algum usuário com o email e senha digitados
      const userFound = users.find(
        (u) => u.email === email && u.password === password
      );

      if (userFound) {
        // Salva o token falso e, O MAIS IMPORTANTE, o ID do usuário para o json-server
        localStorage.setItem("authToken", "token-falso-super-secreto-12345");
        localStorage.setItem("userId", userFound.id); // <-- ESSA É A LINHA QUE FALTAVA
        
        // Redireciona para a página de produtos
        navigate("/products");
      } else {
        setError("Email ou senha incorretos.");
      }
    } catch (err) {
      console.error(err);
      setError("Erro de conexão. O servidor json-server está rodando na porta 3001?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="Login">
      <MainHeader />
      
      <div className="Body">
        <div className="caixalogin">
          
          <div className="lado-esquerdo">
            <h1 className="titulo-estoque">Estoque</h1>
            <img src={logo} alt="Logo Bento Quirino" className="logo-bento" />
          </div>

          <form className="lado-direito" onSubmit={handleLogin}>
            
            {/* Exibe erro caso a senha esteja errada ou o servidor fora do ar */}
            {error && (
              <div style={{ backgroundColor: "#ffebee", color: "#c62828", padding: "10px", borderRadius: "4px", marginBottom: "15px", fontSize: "14px", border: "1px solid #ef9a9a" }}>
                {error}
              </div>
            )}

            <div className="campo-input">
              <label>Email</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ex: admin@bento.com"
              />
            </div>

            <div className="campo-input">
              <label>Senha</label>
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Sua senha"
              />
            </div>

            <button 
              type="submit" 
              className="botao-enviar" 
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "not-allowed" : "pointer" }}
            >
              {loading ? "Entrando..." : "Enviar"}
            </button>
          </form>

        </div>
      </div>
      
      <MainFooter />
    </div>
  );
}

export default Login;