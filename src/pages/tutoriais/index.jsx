import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom"; // <-- Importando hooks de navegação do React Router
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";
import { supabase } from "../../supabase"; // <-- Importando a conexão com o Supabase

function Tutorials() {
  const [tutorials, setTutorials] = useState([]);
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); // Hook para ler os parâmetros da URL facilmente

  useEffect(() => {
    // Lê o ID da URL (ex: ?id=2)
    const idFromUrl = searchParams.get("id");

    // Se não houver ID na URL, redireciona para a Home usando o navigate
    if (!idFromUrl) {
      navigate("/");
      return;
    }

    // Função assíncrona para buscar os tutoriais no Supabase
    const fetchTutorials = async () => {
      try {
        const { data, error } = await supabase
          .from("tutorials")
          .select("*");

        if (error) throw error;

        if (data) {
          setTutorials(data);
          
          // Procura o tutorial específico pelo ID
          const foundTutorial = data.find(t => String(t.id) === String(idFromUrl));

          if (foundTutorial) {
            setSelectedTutorial(foundTutorial);
          } else {
            // Se o ID passado na URL não existir no banco, volta pra Home
            navigate("/");
          }
        }
      } catch (err) {
        console.error("Erro ao buscar tutoriais:", err);
      }
    };

    fetchTutorials();
  }, [searchParams, navigate]); // O useEffect vai rodar novamente se a URL mudar

  // Enquanto não carrega o tutorial selecionado, exibe uma tela de carregamento simples
  if (!selectedTutorial) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Carregando tutorial...</p>
      </div>
    ); 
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
                      // Atualiza a URL e o estado de forma nativa no React
                      navigate(`/tutorials?id=${item.id}`);
                    }}
                    style={{ cursor: "pointer" }}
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
                  {/* Se o conteúdo for HTML salvo no banco, você pode precisar usar dangerouslySetInnerHTML no futuro, mas por enquanto mantemos assim */}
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