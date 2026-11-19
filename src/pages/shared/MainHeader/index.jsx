import React, { useState, useEffect } from "react";
import logo from "../../../images/logo.png";
import defaultProfile from "../../../images/profile.png";
import "./index.css";
import "../index.css";
import { useNavigate } from "react-router-dom";

function MainHeader() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  
  // Pegamos o ID do usuário que foi salvo no login
  const userId = localStorage.getItem("userId");

  // Busca os dados do usuário no json-server caso ele esteja logado
  useEffect(() => {
    if (userId) {
      fetch(`http://localhost:3001/users/${userId}`)
        .then((response) => {
          if (!response.ok) throw new Error("Usuário não encontrado");
          return response.json();
        })
        .then((data) => {
          setUserName(data.name);
        })
        .catch((error) => {
          console.error("Erro ao buscar usuário:", error);
        });
    }
  }, [userId]);

  const handleLogout = () => {
    localStorage.clear(); // Limpa o ID salvo
    navigate("/login");
  };

  return (
    <>
      <header className="Header">
        <div className="LogoDiv" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          <img src={logo} alt="logo" className="Logo" />
        </div>
        
        <div style={{ width: "60%", marginLeft: "3%" }}>
          <div className="Tabs">
            <button onClick={() => navigate("/products")}>
              <p>Produtos</p>
            </button>
            
            {userId && (
              <button onClick={() => navigate("/product/new")}>
                <p>Novo Produto</p>
              </button>
            )}
          </div>
        </div>

        <div style={{ width: "auto", marginLeft: "5%", marginRight: "4%", height: "100%", display: "flex", alignItems: "center", gap: "15px" }}>
          
          {!userId ? (
            <button onClick={() => navigate("/login")}>
              <p>Login</p>
            </button>
          ) : (
            <>
              <span style={{ color: "white", fontWeight: "bold", whiteSpace: "nowrap" }}>
                Olá, {userName || "Carregando..."}
              </span>
              <button 
                onClick={handleLogout} 
                style={{ background: "transparent", border: "1px solid white", color: "white", padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}
              >
                Sair
              </button>
              <img 
                src={defaultProfile} 
                alt="Perfil" 
                className="Profile" 
                onClick={() => navigate("/profile")}
                style={{ cursor: "pointer" }}
              />
            </>
          )}

        </div>
      </header>
    </>
  );
}

export default MainHeader;