import React, { useState, useEffect } from "react";
import logo from "../../../images/logo.png";
import defaultProfile from "../../../images/profile.png";
import "./index.css";
import "../index.css";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../supabase"; // Ajuste o caminho conforme onde você salvou o supabase.js

function MainHeader() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  
  // Pegamos o ID do usuário que foi salvo no login
  const userId = localStorage.getItem("userId");

  // Busca os dados do usuário no Supabase caso ele esteja logado
  useEffect(() => {
    async function fetchUser() {
      if (!userId) return;

      try {
        const { data, error } = await supabase
          .from("users")
          .select("name")
          .eq("id", userId)
          .single(); // .single() garante que retorne apenas 1 objeto, não uma array

        if (error) {
          throw error;
        }

        if (data) {
          setUserName(data.name);
        }
      } catch (error) {
        console.error("Erro ao buscar usuário no Supabase:", error.message);
      }
    }

    fetchUser();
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