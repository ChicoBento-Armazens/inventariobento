import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";
import { useParams, useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { supabase } from "../../supabase"; // <-- Importando a conexão com o Supabase

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Busca apenas o produto atual pelo ID
        const { data: currentProduct, error: productError } = await supabase
          .from("products")
          .select("*")
          .eq("id", id)
          .single(); // Garante que retorna apenas 1 objeto

        if (productError) {
          throw new Error("Erro ao buscar detalhes do produto: " + productError.message);
        }

        setProduct(currentProduct);

        // 2. Se o produto existir, busca até 3 itens da mesma sala (excluindo o atual)
        if (currentProduct && currentProduct.location) {
          const { data: relatedData, error: relatedError } = await supabase
            .from("products")
            .select("*")
            .eq("location", currentProduct.location) // Mesma sala
            .neq("id", currentProduct.id)            // Diferente do ID atual
            .limit(3);                               // No máximo 3 itens
            // Giovanni imbecil inutil
          if (relatedError) {
            console.error("Erro ao buscar produtos relacionados:", relatedError);
          } else {
            setRelatedProducts(relatedData || []);
          }
        }
      } catch (err) {
        console.error("Erro ao buscar produto:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div>
        <MainHeader />
        <div style={{ padding: "50px", textAlign: "center" }}>
          <h2>Carregando informações do patrimônio...</h2>
        </div>
        <MainFooter />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <MainHeader />
        <div style={{ padding: "50px", textAlign: "center", color: "#c62828" }}>
          <h2>Erro de Conexão</h2>
          <p>{error}</p>
          <p>Verifique sua conexão com o Supabase.</p>
          <button onClick={() => navigate('/products')} style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}>Voltar para a lista</button>
        </div>
        <MainFooter />
      </div>
    );
  }

  if (!product) {
    return (
      <div>
        <MainHeader />
        <div style={{ padding: "50px", textAlign: "center" }}>
          <h1>Item não encontrado no banco de dados</h1>
          <button onClick={() => navigate('/products')} style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}>Voltar para a lista</button>
        </div>
        <MainFooter />
      </div>
    );
  }

  const formatDateTime = (dateString) => {
    if (!dateString) return "Data não informada";
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR") + " às " + date.toLocaleTimeString("pt-BR", { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="ProductsPage">
      <MainHeader />

      <div className="ProductPageContainer">
        <div className="LeftSection">
          <div className="MainImage">
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }}
              onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/300?text=Sem+Imagem"; }}
            />
          </div>

          {/* Container para agrupar os botões de ação */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "15px" }}>
            
            <button 
              className="EditButton"
              onClick={() => navigate(`/product/edit/${product.id}`)}
              style={{
                padding: "12px",
                backgroundColor: "#1976d2",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px",
                width: "100%",
                transition: "background-color 0.2s"
              }}
            >
              Editar Produto
            </button>
            
          </div>
        </div>

        <div className="CenterSection">
          <h1 className="ProductTitle">{product.name}</h1>
          <h2 style={{ color: "#d32f2f", marginTop: "-10px", marginBottom: "20px" }}>
            Patrimônio: {product.patrimonyId}
          </h2>

          <div className="TopInfo">
            <div className="InfoBox DescriptionBox">
              <h3>Descrição</h3>
              <p>{product.description}</p>
            </div>

            <div className="InfoBox ConditionBox">
              <h3>Condição Específica</h3>
              <p>{product.condition}</p>
            </div>
          </div>

          <div className="BottomInfo">
            <div className="InfoBox PhotosBox">
              <h3>Fotos do Item</h3>
              <div className="ExtraPhotosGrid">
                {product.secondaryImages && product.secondaryImages.map((imgUrl, index) => (
                  <div key={index} className="SmallPhoto">
                    <img 
                      src={imgUrl} 
                      alt={`Foto adicional ${index + 1}`} 
                      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px" }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="InfoBox LocationBox">
              <h3>Localização e Histórico</h3>
              <div style={{ padding: "10px", backgroundColor: "#f9f9f9", borderRadius: "8px", border: "1px solid #eee", textAlign: "center", marginBottom: "10px" }}>
                <span style={{ fontSize: "1.2em", fontWeight: "bold", color: "#333" }}>
                  {product.location}
                </span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.85em", color: "#555" }}>
                <li><strong>Tombado em:</strong> {formatDateTime(product.createdAt)}</li>
                <li><strong>Modificado em:</strong> {formatDateTime(product.updatedAt)}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="RightSection">
          <h2 className="RelatedTitle">Outros itens na {product.location}</h2>

          {relatedProducts.length > 0 ? (
            relatedProducts.map((related) => (
              <div
                className="RelatedCard"
                key={related.id}
                onClick={() => navigate(`/product/${related.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="RelatedImage">
                  <img 
                    src={related.image} 
                    alt={related.name} 
                    style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px" }}
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/60?text=Img"; }}
                  />
                </div>

                <div className="RelatedInfo">
                  <strong>{related.name}</strong>
                  <p style={{ fontSize: "0.8em", color: "#666" }}>Patrimônio: {related.patrimonyId}</p>
                </div>
              </div>
            ))
          ) : (
            <p style={{ fontSize: "0.9em", color: "#666" }}>Nenhum outro item registrado nesta sala.</p>
          )}
        </div>
      </div>

      <MainFooter />
    </div>
  );
}

export default ProductPage;