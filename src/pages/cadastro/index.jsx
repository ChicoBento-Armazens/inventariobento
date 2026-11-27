import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";
import { supabase } from "../../supabase"; // <-- Importando a conexão com o Supabase

function Cadastro() {
  const navigate = useNavigate();

  // Estados para os campos do formulário do novo produto
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  
  // Estados de controle
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  
  // Estado para os produtos relacionados (barra lateral)
  const [relatedProducts, setRelatedProducts] = useState([]);

  // Busca alguns produtos para a barra lateral ao carregar a página
  useEffect(() => {
    const fetchRelated = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .limit(2); // Pega apenas 2 produtos para a barra lateral
      
      if (!error && data) {
        setRelatedProducts(data);
      }
    };
    fetchRelated();
  }, []);

  // Função para salvar o produto no Supabase
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      // Insere os dados na tabela 'products' do Supabase
      const { error } = await supabase.from("products").insert([
        {
          name: name,
          description: description,
          condition: condition,
          location: location,
          image: imageUrl,
          updatedAt: new Date().toISOString(), // Salva a data atual
        },
      ]);

      if (error) throw error;

      setMessage({ type: "success", text: "Produto cadastrado com sucesso!" });
      
      // Limpa o formulário após o sucesso
      setName("");
      setDescription("");
      setCondition("");
      setLocation("");
      setImageUrl("");

      // Opcional: Redirecionar para a página de produtos após 2 segundos
      // setTimeout(() => navigate("/products"), 2000);

    } catch (err) {
      console.error("Erro ao cadastrar produto:", err);
      setMessage({ type: "error", text: "Erro ao cadastrar o produto. Tente novamente." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ProductsPage">
      <MainHeader />

      {/* Transformamos o container principal em um formulário */}
      <form className="ProductPageContainer" onSubmit={handleAddProduct}>
        
        {/* LADO ESQUERDO */}
        <div className="LeftSection">
          <div className="MainImage">
            {imageUrl ? (
              <img src={imageUrl} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }} />
            ) : (
              <div className="ImagePlaceholder">🖼️</div>
            )}
          </div>
          
          {/* Campo para a URL da imagem */}
          <input 
            type="url" 
            placeholder="Cole a URL da imagem aqui..." 
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            style={{ width: "100%", marginTop: "10px", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
          />

          <button type="submit" className="ReportButton" disabled={loading} style={{ marginTop: "15px", cursor: loading ? "not-allowed" : "pointer" }}>
            {loading ? "Salvando..." : "Salvar Produto"}
          </button>

          {/* Mensagens de Sucesso ou Erro */}
          {message.text && (
            <div style={{ marginTop: "10px", padding: "10px", borderRadius: "4px", color: "#fff", backgroundColor: message.type === "success" ? "#2e7d32" : "#d32f2f" }}>
              {message.text}
            </div>
          )}
        </div>

        {/* CENTRO */}
        <div className="CenterSection">
          {/* Título agora é um input */}
          <input 
            className="ProductTitle" 
            placeholder="Nome do Produto" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", border: "none", borderBottom: "2px solid #ccc", background: "transparent", fontSize: "2rem", marginBottom: "20px", outline: "none" }}
          />

          <div className="TopInfo">
            <div className="InfoBox DescriptionBox">
              <h3>Descrição</h3>
              <textarea 
                placeholder="Digite a descrição do produto..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                style={{ width: "100%", minHeight: "80px", padding: "8px", borderRadius: "4px", border: "1px solid #ccc", resize: "vertical" }}
              />
            </div>

            <div className="InfoBox ConditionBox">
              <h3>Condição</h3>
              <input 
                type="text"
                placeholder="Ex: Novo, Usado, Semi-novo"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                required
                style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              />
            </div>
          </div>

          <div className="BottomInfo">
            <div className="InfoBox PhotosBox">
              <h3>Fotos adicionais</h3>
              <div className="ExtraPhotosGrid">
                <div className="SmallPhoto">🖼️</div>
                <div className="SmallPhoto">🖼️</div>
                <div className="SmallPhoto">🖼️</div>
              </div>
              <p style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>*Recurso em desenvolvimento</p>
            </div>

            <div className="InfoBox LocationBox">
              <h3>Local</h3>
              <input 
                type="text"
                placeholder="Ex: Prateleira A, Armazém 2"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              />
            </div>
          </div>
        </div>

        {/* LADO DIREITO */}
        <div className="RightSection">
          <h2 className="RelatedTitle">Produtos recentes</h2>

          {relatedProducts.length > 0 ? (
            relatedProducts.map((prod) => (
              <div
                key={prod.id}
                className="RelatedCard"
                onClick={() => navigate(`/product/${prod.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="RelatedImage">
                  {prod.image ? (
                    <img src={prod.image} alt={prod.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px" }} />
                  ) : (
                    "🖼️"
                  )}
                </div>

                <div className="RelatedInfo">
                  <strong>{prod.name}</strong>
                  <p>{prod.condition || "Sem condição especificada"}</p>
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: "#666", fontSize: "14px" }}>Carregando...</p>
          )}
        </div>
      </form>

      <MainFooter />
    </div>
  );
}

export default Cadastro;