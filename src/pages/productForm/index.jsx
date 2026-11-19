import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";

function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // Se tiver ID na URL, estamos no modo de Edição
  const userId = localStorage.getItem("userId");

  // 1. Adicionado o campo "condition" no estado inicial
  const [formData, setFormData] = useState({
    name: "",
    patrimonyId: "",
    location: "",
    image: "",
    description: "",
    condition: "" 
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!id);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    if (id) {
      fetch(`http://localhost:3001/products/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Produto não encontrado.");
          return res.json();
        })
        .then((data) => {
          // 2. Preenchendo o campo "condition" ao editar
          setFormData({
            name: data.name || "",
            patrimonyId: data.patrimonyId || "",
            location: data.location || "",
            image: data.image || "",
            description: data.description || "",
            condition: data.condition || ""
          });
        })
        .catch((err) => setError(err.message))
        .finally(() => setFetching(false));
    }
  }, [id, userId, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const url = id ? `http://localhost:3001/products/${id}` : "http://localhost:3001/products";
    const method = id ? "PATCH" : "POST";

    const payload = {
      ...formData,
      ...( !id && { createdAt: new Date().toISOString() } ),
      // Atualiza a data de modificação sempre que salvar
      updatedAt: new Date().toISOString() 
    };

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("Erro ao salvar o produto no banco de dados.");

      // 3. Pega a resposta do servidor para descobrir o ID do item recém-criado
      const savedProduct = await res.json();

      // 4. Redireciona para a página do produto (usando o ID retornado pelo servidor)
      navigate(`/product/${savedProduct.id}`);
      
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="Products">
      <MainHeader />
      
      <div className="Body">
        <div className="ProductsContent">
          
          <div className="Box">
            <h2>{id ? "Editar Produto" : "Cadastrar Novo Produto"}</h2>
            
            {error && (
              <div className="ErrorMessage">
                {error}
              </div>
            )}

            {fetching ? (
              <p>Carregando dados do produto...</p>
            ) : (
              <form onSubmit={handleSubmit} className="ProductForm">
                
                <div className="FormGroup">
                  <label>Nome do Produto</label>
                  <input 
                    type="text" 
                    name="name"
                    required 
                    value={formData.name}
                    onChange={handleChange}
                    className="FormInput"
                    placeholder="Ex: Monitor Dell 24 polegadas"
                  />
                </div>

                <div className="FormGroup">
                  <label>Nº do Patrimônio</label>
                  <input 
                    type="text" 
                    name="patrimonyId"
                    required 
                    value={formData.patrimonyId}
                    onChange={handleChange}
                    className="FormInput"
                    placeholder="Ex: 532277234"
                  />
                </div>

                <div className="FormGroup">
                  <label>Localização (Sala)</label>
                  <select 
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className="FormInput"
                  >
                    <option value="">Selecione uma sala...</option>
                    <option value="Sala 01">Sala 01</option>
                    <option value="Sala 02">Sala 02</option>
                    <option value="Laboratório de Informática">Laboratório de Informática</option>
                    <option value="Laboratório de Ciências">Laboratório de Ciências</option>
                    <option value="Sala de Vídeo">Sala de Vídeo</option>
                    <option value="Sala dos Professores">Sala dos Professores</option>
                  </select>
                </div>

                {/* 5. Adicionado o campo de Condição Específica */}
                <div className="FormGroup">
                  <label>Condição Específica</label>
                  <input 
                    type="text" 
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    className="FormInput"
                    placeholder="Ex: Novo, Tampo riscado, Faltando peça..."
                  />
                </div>

                <div className="FormGroup">
                  <label>URL da Imagem</label>
                  <input 
                    type="text" 
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    className="FormInput"
                    placeholder="/images/produto"
                  />
                </div>

                <div className="FormGroup">
                  <label>Descrição / Observações</label>
                  <textarea 
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className="FormInput"
                    placeholder="Detalhes sobre o estado do item..."
                  />
                </div>

                <div className="FormActions">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="SubmitButton"
                  >
                    {loading ? "Salvando..." : "Salvar Produto"}
                  </button>
                  
                  <button 
                    type="button" 
                    onClick={() => navigate("/products")}
                    className="CancelButton"
                  >
                    Cancelar
                  </button>
                </div>

              </form>
            )}
          </div>

        </div>
      </div>
      
      <MainFooter />
    </div>
  );
}

export default ProductForm;