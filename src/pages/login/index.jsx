import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../images/logo.png";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader/index.jsx";
import MainFooter from "../shared/MainFooter/index.jsx";
import { supabase } from "../../supabase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Consulta direta na tabela 'users' do banco de dados
      // Busca um único registro que tenha o email e a senha correspondentes
      const { data, error: dbError } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .eq("password", password)
        .single();

      // O método .single() retorna erro se não encontrar nenhuma linha ou encontrar mais de uma
      if (dbError || !data) {
        throw new Error("Usuário não encontrado ou senha incorreta.");
      }

      // Se encontrou o usuário na tabela, salva os dados no localStorage
      // Como não estamos usando o Auth nativo, criamos um token fictício ou salvamos apenas o ID
      localStorage.setItem("authToken", "sessao-tabela-users");
      localStorage.setItem("userId", data.id);
      
      // Redireciona para a página de produtos
      navigate("/products");
      
    } catch (err) {
      console.error("Erro no login:", err);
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