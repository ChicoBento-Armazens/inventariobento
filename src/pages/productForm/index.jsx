import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./index.css";
import "../shared/index.css";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";
import { supabase } from "../../supabase"; // <-- Importando a conexão com o Supabase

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

  // Busca os dados do produto no Supabase caso seja edição
  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    if (id) {
      const fetchProduct = async () => {
        try {
          const { data, error: supabaseError } = await supabase
            .from("products")
            .select("*")
            .eq("id", id)
            .single(); // .single() garante que pegamos um único objeto

          if (supabaseError) {
            throw new Error("Produto não encontrado ou erro no banco.");
          }

          if (data) {
            // 2. Preenchendo o campo "condition" ao editar
            setFormData({
              name: data.name || "",
              patrimonyId: data.patrimonyId || "",
              location: data.location || "",
              image: data.image || "",
              description: data.description || "",
              condition: data.condition || ""
            });
          }
        } catch (err) {
          setError(err.message);
        } finally {
          setFetching(false);
        }
      };

      fetchProduct();
    }
  }, [id, userId, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      ...formData,
      ...( !id && { createdAt: new Date().toISOString() } ),
      // Atualiza a data de modificação sempre que salvar
      updatedAt: new Date().toISOString() 
    };

    try {
      let savedProduct;

      if (id) {
        // MODO EDIÇÃO: Atualiza o registro existente no Supabase
        const { data, error: updateError } = await supabase
          .from("products")
          .update(payload)
          .eq("id", id)
          .select()
          .single(); // .select().single() retorna o item atualizado

        if (updateError) throw new Error(updateError.message);
        savedProduct = data;
      } else {
        // MODO CRIAÇÃO: Insere um novo registro no Supabase
        const { data, error: insertError } = await supabase
          .from("products")
          .insert([payload])
          .select()
          .single(); // Retorna o item recém-criado (com o ID gerado)

        if (insertError) throw new Error(insertError.message);
        savedProduct = data;
      }

      // 4. Redireciona para a página do produto (usando o ID retornado pelo Supabase)
      navigate(`/product/${savedProduct.id}`);
      
    } catch (err) {
      console.error(err);
      setError("Erro ao salvar o produto: " + err.message);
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
              <div className="ErrorMessage" style={{ backgroundColor: "#ffebee", color: "#c62828", padding: "10px", marginBottom: "15px", borderRadius: "5px" }}>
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