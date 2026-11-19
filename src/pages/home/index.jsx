import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // <-- Importação necessária para os botões funcionarem
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";

function Home() {
  const [news, setNews] = useState([]);
  const [tutorials, setTutorials] = useState([]);
  const [products, setProducts] = useState([]);
  
  const navigate = useNavigate(); // <-- Inicializando o hook de navegação

  useEffect(() => {
    fetch("http://localhost:3001/news")
      .then((res) => res.json())
      .then((data) => setNews(data))
      .catch((err) => console.error("Erro ao buscar notícias:", err));

    fetch("http://localhost:3001/tutorials")
      .then((res) => res.json())
      .then((data) => setTutorials(data))
      .catch((err) => console.error("Erro ao buscar tutoriais:", err));

    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then((data) => {
        // Ordena os produtos pela data de modificação (updatedAt) de forma decrescente
        // e recorta (slice) para manter apenas os 8 primeiros.
        const recentProducts = data
          .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
          .slice(0, 8);
          
        setProducts(recentProducts);
      })
      .catch((err) => console.error("Erro ao buscar produtos:", err));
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
                {news.map((item, i) => (
                  <div key={item.id || i} className="NewsCard">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="Box">
              <div className="BoxHeader">
                <h2>Tutoriais</h2>
              </div>

              <div className="ScrollableContent">
                {tutorials.map((item, i) => (
                  <div key={item.id || i} className="TutorialCard">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    {/* Botão de tutoriais corrigido usando navigate */}
                    <button onClick={() => navigate(`/tutorials?id=${item.id}`)}>
                      Abrir tutorial
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="Box ProductsBox">
            <div className="BoxHeader">
              <h2>Produtos relevantes</h2>
            </div>

            <div className="ScrollableContent">
              {products.map((prod, i) => (
                <div key={prod.id || i} className="ProductCard">
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    className="ProductImage" 
                  />

                  <div className="ProductInfo">
                    <strong>{prod.name}</strong>
                    <p>{prod.description}</p>
                  </div>

                  <button onClick={() => navigate(`/product/${prod.id}`)}>
                    Mais informações
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <MainFooter />
    </div>
  );
}

export default Home;