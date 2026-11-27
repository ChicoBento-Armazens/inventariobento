import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";
import { supabase } from "../../supabase"; // <-- Importando a conexão com o Supabase

function Home() {
  const [news, setNews] = useState([]);
  const [tutorials, setTutorials] = useState([]);
  const [products, setProducts] = useState([]);
  
  const navigate = useNavigate();

  useEffect(() => {
    // Criamos uma função assíncrona para buscar todos os dados do Supabase
    const fetchHomeData = async () => {
      try {
        // 1. Busca as Notícias
        const { data: newsData, error: newsError } = await supabase
          .from("news")
          .select("*");
        
        if (newsError) console.error("Erro ao buscar notícias:", newsError);
        else setNews(newsData || []);

        // 2. Busca os Tutoriais
        const { data: tutorialsData, error: tutorialsError } = await supabase
          .from("tutorials")
          .select("*");
        
        if (tutorialsError) console.error("Erro ao buscar tutoriais:", tutorialsError);
        else setTutorials(tutorialsData || []);

        // 3. Busca os Produtos (Já ordenados e limitados pelo banco de dados!)
        const { data: productsData, error: productsError } = await supabase
          .from("products")
          .select("*")
          .order("updatedAt", { ascending: false }) // Ordena do mais recente para o mais antigo
          .limit(8); // Pega apenas os 8 primeiros
        
        if (productsError) console.error("Erro ao buscar produtos:", productsError);
        else setProducts(productsData || []);

      } catch (err) {
        console.error("Erro geral ao carregar a página inicial:", err);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="Home">
      <MainHeader />

      <div className="Body Homepage">
        <div className="HomeContent">

          <div className="LeftColumn">

            <div className="Box">
              <div className="BoxHeader">
                <h2>Notícias</h2>
              </div>

              <div className="ScrollableContent">
                {news.length > 0 ? (
                  news.map((item, i) => (
                    <div key={item.id || i} className="NewsCard">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  ))
                ) : (
                  <p style={{ padding: "10px", color: "#666" }}>Nenhuma notícia encontrada.</p>
                )}
              </div>
            </div>

            <div className="Box">
              <div className="BoxHeader">
                <h2>Tutoriais</h2>
              </div>

              <div className="ScrollableContent">
                {tutorials.length > 0 ? (
                  tutorials.map((item, i) => (
                    <div key={item.id || i} className="TutorialCard">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                      <button onClick={() => navigate(`/tutorials?id=${item.id}`)}>
                        Abrir tutorial
                      </button>
                    </div>
                  ))
                ) : (
                  <p style={{ padding: "10px", color: "#666" }}>Nenhum tutorial encontrado.</p>
                )}
              </div>
            </div>
          </div>

          <div className="Box ProductsBox">
            <div className="BoxHeader">
              <h2>Produtos relevantes</h2>
            </div>

            <div className="ScrollableContent">
              {products.length > 0 ? (
                products.map((prod, i) => (
                  <div key={prod.id || i} className="ProductCard">
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="ProductImage"
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/150?text=Sem+Imagem"; }}
                    />

                    <div className="ProductInfo">
                      <strong>{prod.name}</strong>
                      <p>{prod.description}</p>
                    </div>

                    <button onClick={() => navigate(`/product/${prod.id}`)}>
                      Mais informações
                    </button>
                  </div>
                ))
              ) : (
                <p style={{ padding: "10px", color: "#666" }}>Nenhum produto encontrado.</p>
              )}
            </div>
          </div>

        </div>
      </div>

      <MainFooter />
    </div>
  );
}

export default Home;