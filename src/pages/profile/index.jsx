import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import profilePicture from "../../images/profile.png";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader/index.jsx";
import MainFooter from "../shared/MainFooter/index.jsx";
import { supabase } from "../../supabase"; // <-- Importando a conexão com o Supabase

function Profile() {
  const navigate = useNavigate();
  const [mostrarSenha, setMostrarSenha] = useState(false);
  
  // Estado para armazenar os dados vindos do Supabase
  const [userData, setUserData] = useState({
    name: "Carregando...",
    email: "Carregando...",
    password: ""
  });

  const userId = localStorage.getItem("userId");

  // Proteção de Rota e Fetch no Supabase
  useEffect(() => {
    // Se não tiver ID salvo, expulsa para o login
    if (!userId) {
      navigate("/login");
      return;
    }

    // Função assíncrona para buscar os dados completos do usuário no Supabase
    async function fetchUserData() {
      try {
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", userId)
          .single(); // .single() garante que pegamos apenas o objeto do usuário, não uma array

        if (error) {
          throw error;
        }

        if (data) {
          setUserData({
            name: data.name,
            email: data.email,
            password: data.password
          });
        }
      } catch (error) {
        console.error("Erro ao buscar dados do usuário:", error.message);
        // Se der erro (ex: usuário deletado do banco), limpa tudo e desloga
        localStorage.clear();
        navigate("/login");
      }
    }

    fetchUserData();
  }, [userId, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="ProfilePage">
      <MainHeader />

      <div className="Body">
        <div className="ProfileCard">
          <img
            src={profilePicture}
            alt="Foto de perfil"
            className="ProfileImage"
          />

          {/* Nome vindo do Supabase */}
          <h1>{userData.name}</h1>

          <div className="ProfileInfo">
            <div className="InfoRow">
              <span>Email</span>
              {/* Email vindo do Supabase */}
              <input type="email" value={userData.email} readOnly />
            </div>

            <div className="InfoRow">
              <span>Senha</span>

              <div className="PasswordContainer">
                {/* Senha real vinda do Supabase, mostrada ou oculta */}
                <input
                  type={mostrarSenha ? "text" : "password"}
                  value={userData.password}
                  readOnly
                />

                <button
                  type="button"
                  className="ShowPasswordButton"
                  onClick={() => setMostrarSenha(!mostrarSenha)}
                >
                  {mostrarSenha ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </div>
          </div>

          <div className="ProfileActions">
            <button>Editar Perfil</button>
            <button>Trocar Senha</button>
            <button onClick={handleLogout} style={{ backgroundColor: "#d32f2f", color: "white", border: "none", marginTop: "10px" }}>
              Sair da Conta
            </button>
          </div>
        </div>
      </div>

      <MainFooter />
    </div>
  );
}

export default Profile;