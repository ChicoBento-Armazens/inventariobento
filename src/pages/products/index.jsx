import "./index.css";
import "../shared/index.css";
import CustomSelect from "../shared/CustomSelect";
import MainHeader from "../shared/MainHeader";
import MainFooter from "../shared/MainFooter";
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect, useMemo } from "react";
import { supabase } from "../../supabase"; // <-- Importando a conexão com o Supabase

function Products() {
  const navigate = useNavigate();

  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 
  
  const [searchQuery, setSearchQuery] = useState("");
  const [room, setRoom] = useState("");
  const [sort, setSort] = useState("");

  // Busca os dados diretamente da tabela 'products' no Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error: supabaseError } = await supabase
          .from("products")
          .select("*");
        
        // Se o Supabase retornar algum erro, disparamos para o catch
        if (supabaseError) {
          throw new Error(supabaseError.message);
        }

        // Garante que setamos os dados ou uma array vazia caso não tenha nada
        setAllProducts(data || []);
      } catch (err) {
        console.error("Erro ao carregar produtos:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Lógica para pegar os 5 últimos itens adicionados
  const recentProducts = useMemo(() => {
    return [...allProducts]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [allProducts]);

  // Lógica de filtragem e ordenação (mantida no lado do cliente)
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (searchQuery.trim() !== "") {
      const lowerCaseQuery = searchQuery.toLowerCase();
      result = result.filter(
        (prod) =>
          (prod.name && prod.name.toLowerCase().includes(lowerCaseQuery)) ||
          (prod.description && prod.description.toLowerCase().includes(lowerCaseQuery)) ||
          (prod.patrimonyId && prod.patrimonyId.includes(lowerCaseQuery))
      );
    }

    if (room !== "") {
      result = result.filter((prod) => prod.location === room);
    }

    if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "patrimony") {
      result.sort((a, b) => a.patrimonyId.localeCompare(b.patrimonyId));
    } else if (sort === "newest") {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [searchQuery, room, sort, allProducts]);

  const formatDate = (dateString) => {
    if (!dateString) return "Data não informada";
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  return (
    <div className="Products">
      <MainHeader />
      <div className="Body">
        <div className="ProductsContent">
          
          {/* Exibe mensagem de erro se a API falhar (Atualizado para o Supabase) */}
          {error && (
            <div style={{ width: "100%", padding: "15px", backgroundColor: "#ffebee", color: "#c62828", marginBottom: "20px", borderRadius: "8px", border: "1px solid #ef9a9a" }}>
              <strong>Erro ao conectar com o banco de dados:</strong> {error}. <br/>
              Verifique sua conexão com o Supabase ou as permissões da tabela.
            </div>
          )}

          {/* Coluna Esquerda - Recentes */}
          <div className="Box RecentProducts">
            <h2>Últimos itens tombados</h2>
            {loading ? (
              <p>Carregando...</p>
            ) : recentProducts.length === 0 ? (
              <p>Nenhum produto cadastrado.</p>
            ) : (
              recentProducts.map((prod) => (
                <div key={prod.id} className="ProductCard">
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    className="ProductImage"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/150?text=Sem+Imagem"; }}
                  />
                  <div className="ProductInfo">
                    <strong>{prod.name}</strong>
                    <p>Patrimônio: {prod.patrimonyId}</p>
                    <small>Local: {prod.location}</small>
                    <small style={{ color: "#888", display: "block", marginTop: "4px" }}>
                      Adicionado em: {formatDate(prod.createdAt)}
                    </small>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Coluna Direita - Pesquisa */}
          <div className="Box SearchBox">
            <h2>Pesquisa de Patrimônio</h2>
            <div className="SearchFilters">
              <input
                type="text"
                placeholder="Busque por nome ou nº do patrimônio..."
                className="SearchInput"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <div className="FilterBox">
                <h4>Filtros</h4>

                <CustomSelect
                  placeholder="Sala"
                  value={room}
                  onChange={setRoom}
                  options={[
                    { value: "", label: "Todas as salas" },
                    { value: "Sala 01", label: "Sala 01" },
                    { value: "Sala 02", label: "Sala 02" },
                    { value: "Laboratório de Informática", label: "Lab. Informática" },
                    { value: "Laboratório de Ciências", label: "Lab. Ciências" },
                    { value: "Sala de Vídeo", label: "Sala de Vídeo" },
                    { value: "Sala dos Professores", label: "Sala dos Professores" }
                  ]}
                />

                <CustomSelect
                  placeholder="Ordenar por"
                  value={sort}
                  onChange={setSort}
                  options={[
                    { value: "", label: "Padrão" },
                    { value: "newest", label: "Mais Recentes" },
                    { value: "name", label: "Ordem Alfabética" },
                    { value: "patrimony", label: "Nº do Patrimônio" }
                  ]}
                />
              </div>
            </div>

            <h3>Resultados ({filteredProducts.length}):</h3>

            {loading ? (
              <p>Buscando itens no banco de dados...</p>
            ) : filteredProducts.length === 0 && !error ? (
              <p style={{ color: "#666", marginTop: "10px" }}>Nenhum item encontrado.</p>
            ) : (
              filteredProducts.map((prod) => (
                <div key={prod.id} className="ProductCard SearchResult">
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    className="ProductImage"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/150?text=Sem+Imagem"; }}
                  />

                  <div className="ProductInfo">
                    <strong>{prod.name}</strong>
                    <p style={{ margin: "4px 0", color: "#d32f2f", fontWeight: "bold" }}>
                      Patrimônio: {prod.patrimonyId}
                    </p>
                    <span className="LocationSummary" style={{ fontSize: "0.85em", color: "#555" }}>
                      <strong>Localização atual:</strong> {prod.location}
                    </span>
                  </div>

                  <button
                    className="InfoButton"
                    onClick={() => window.open(`#/product/${prod.id}`, "_blank", "noopener,noreferrer")}
                  >
                    Ver detalhes
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <MainFooter />
    </div>
  );
}

export default Products;