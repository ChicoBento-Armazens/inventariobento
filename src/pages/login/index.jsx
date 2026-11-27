import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../images/logo.png";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader/index.jsx";
import MainFooter from "../shared/MainFooter/index.jsx";
import { supabase } from "../../supabase"; // <-- Importando a conexão com o Supabase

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
      // Faz o login utilizando a autenticação do Supabase
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      // Se o Supabase retornar um erro (ex: senha incorreta), lançamos para o catch
      if (authError) {
        throw authError;
      }

      // Se o login for bem-sucedido, o Supabase retorna os dados do usuário e a sessão
      if (data.user && data.session) {
        // Mantemos a gravação no localStorage para manter compatibilidade 
        // caso outras partes do seu app ainda usem isso para verificar se está logado.
        // O Supabase também gerencia a própria sessão automaticamente.
        localStorage.setItem("authToken", data.session.access_token);
        localStorage.setItem("userId", data.user.id);
        
        // Redireciona para a página de produtos
        navigate("/products");
      }
    } catch (err) {
      console.error("Erro no login:", err);
      // Mensagem de erro atualizada para refletir o novo sistema
      setError("Email ou senha incorretos. Verifique seus dados e tente novamente.");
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
            
            {/* Exibe erro caso a senha esteja errada */}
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