import React, { useState, useEffect } from "react";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";

function Tutorials() {
  const [tutorials, setTutorials] = useState([]);
  const [selectedTutorial, setSelectedTutorial] = useState(null);

  useEffect(() => {
    // Lê a URL para pegar o ID (ex: ?id=2)
    const params = new URLSearchParams(window.location.search);
    const idFromUrl = params.get("id");

    // Se não houver ID na URL (tentativa de entrar direto), redireciona para a Home
    if (!idFromUrl) {
      window.location.href = "/";
      return;
    }

    fetch("http://localhost:3001/tutorials")
      .then((res) => res.json())
      .then((data) => {
        setTutorials(data);
        
        // Procura o tutorial específico pelo ID (convertendo para string para garantir a comparação)
        const foundTutorial = data.find(t => String(t.id) === String(idFromUrl));

        if (foundTutorial) {
          setSelectedTutorial(foundTutorial);
        } else {
          // Se o ID passado na URL não existir no banco de dados, redireciona para a Home
          window.location.href = "/";
        }
      })
      .catch((err) => console.error("Erro ao buscar tutoriais:", err));
  }, []);

  // Enquanto não carrega o tutorial selecionado, pode retornar nulo ou um loading para evitar piscar a tela
  if (!selectedTutorial) {
    return null; 
  }

  return (
    <div className="Tutorials">
      <MainHeader />

      <div className="Body TutorialsPage">
        <div className="TutorialsContent">

          {/* Coluna da Esquerda: Lista de Tutoriais */}
          <div className="LeftColumn">
            <div className="Box">
              <div className="BoxHeader">
                <h2>Lista de Tutoriais</h2>
              </div>

              <div className="ScrollableContent">
                {tutorials.map((item, i) => (
                  <div 
                    key={item.id || i} 
                    className={`TutorialCard ${selectedTutorial.id === item.id ? 'active' : ''}`}
                    onClick={() => {
                      // Atualiza a URL sem recarregar a página ao clicar em outro tutorial da lista
                      window.history.pushState({}, '', `/tutorials?id=${item.id}`);
                      setSelectedTutorial(item);
                    }}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Coluna da Direita: Painel de Leitura do Tutorial */}
          <div className="Box ReadingBox">
            <div className="BoxHeader">
              <h2>{selectedTutorial.title}</h2>
            </div>

            <div className="ScrollableContent ReadingContent">
              <div className="TutorialText">
                <p className="TutorialDescription">
                  {selectedTutorial.text}
                </p>
                
                <hr />
                
                <div className="TutorialBody">
                  {selectedTutorial.content}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <MainFooter />
    </div>
  );
}

export default Tutorials;