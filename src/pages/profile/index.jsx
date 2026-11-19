import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import profilePicture from "../../images/profile.png";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader/index.jsx";
import MainFooter from "../shared/MainFooter/index.jsx";

function Profile() {
  const navigate = useNavigate();
  const [mostrarSenha, setMostrarSenha] = useState(false);
  
  // Estado para armazenar os dados vindos do db.json
  const [userData, setUserData] = useState({
    name: "Carregando...",
    email: "Carregando...",
    password: ""
  });

  const userId = localStorage.getItem("userId");

  // Proteção de Rota e Fetch no json-server
  useEffect(() => {
    // Se não tiver ID salvo, expulsa para o login
    if (!userId) {
      navigate("/login");
      return;
    }

    // Busca os dados completos do usuário na API
    fetch(`http://localhost:3001/users/${userId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erro ao buscar dados do usuário");
        }
        return response.json();
      })
      .then((data) => {
        setUserData(data); // Salva os dados do db.json no estado
      })
      .catch((error) => {
        console.error(error);
        // Se der erro (ex: usuário deletado do banco), limpa tudo e desloga
        localStorage.clear();
        navigate("/login");
      });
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

          {/* Nome vindo do json-server */}
          <h1>{userData.name}</h1>

          <div className="ProfileInfo">
            <div className="InfoRow">
              <span>Email</span>
              {/* Email vindo do json-server */}
              <input type="email" value={userData.email} readOnly />
            </div>

            <div className="InfoRow">
              <span>Senha</span>

              <div className="PasswordContainer">
                {/* Senha real vinda do json-server, mostrada ou oculta */}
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