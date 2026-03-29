import "../styles/AdministracaoStyles.css";
import { useEffect, useState } from "react";
import { useProdutos } from "../hooks/usefetch";
import { useGetClient } from "../hooks/usefetchGetClient";
import EditProdutoCard from "../components/ui/CardsEdicaoAdmin";
import ExcluirProdutoCard from "../components/ui/CardsExcluirAdmin";
import AddProdutocard from "../components/ui/CardsAddProdutAdmin";
import EditarClient from "../components/ui/CardsEditarUsuario";
import ExcluirClient from "../components/ui/CardsExcluirUsuario";

export default function Administracao() {
  const { data, isLoading, error } = useProdutos();
  const { data:usuarios , isLoading:loadingUsuarios , error:errosUsuarios } = useGetClient();
  const [texto, setTexto] = useState("Produtos");
  const [tipo, setTipo] = useState("produtos");
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const [produtoEditado, setprodutoEditado] = useState(null);
  const [produtoExcluir, setProdutoExcluir] = useState(null);
  const [usuarioEditado, setUsuarioEditado] = useState(null);
  const [usuarioExcluir, setUsuarioExcluir] = useState(null);
  const itensPorPagina = 6;

  useEffect(() => {

    const interval = setInterval(() => {
      setTexto(prev =>
        prev === "Produtos"
          ? "Usuarios"
          : prev === "Usuarios"
            ? "Anuncios"
            : "Produtos"
      );
    }, 4000);

    return () => clearInterval(interval);

  }, []);

  const produtosFiltrados =
    data?.filter(produto =>
      produto.nome.toLowerCase().includes(busca.toLowerCase())
    ) || [];

  {/*  Testes em paginas */ }
  const inicio = (pagina - 1) * itensPorPagina;
  const fim = inicio + itensPorPagina;
  const produtosPagina = produtosFiltrados.slice(inicio, fim);
  const totalPaginas = Math.ceil(produtosFiltrados.length / itensPorPagina);

  return (
    <div className="admin-container">

      <div className="admin-header">
        <h1 key={texto} className="titulo-animado">
          Administração dos {texto}
        </h1>
        <div className="admin-actions">
          <p>Criação</p>
          <p>Edição</p>
          <p>Excluir</p>
          <p>Visualização detalhada</p>
        </div>
      </div>

      <div className="admin-menu">
        <button
          className={tipo === "produtos" ? "active" : ""}
          onClick={() => setTipo("produtos")}
        >
          Produtos
        </button>
        <button
          className={tipo === "usuarios" ? "active" : ""}
          onClick={() => setTipo("usuarios")}
        >
          Usuários
        </button>
        <button
          className={tipo === "anuncios" ? "active" : ""}
          onClick={() => setTipo("anuncios")}
        >
          Anúncios
        </button>
      </div>


      {/* BUSCA TAMBEM EM TESTE */}
      {tipo === "produtos" && (
        <div className="admin-search">
          <input
            placeholder="🔎 Buscar produto..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
      )}

      <div className="admin-table">
        {isLoading && (
          <div className="skeleton-container">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton-row"></div>
            ))}
          </div>
        )}

        {error && <p>Erro ao carregar dados</p>}
        {/* DEIXE OS ESPACOES PARA MELHOR COMPREENCAO */}
        {tipo === "produtos" && !isLoading && (
          < table >

            <thead>
              <tr>
                <th>ID</th>
                <th>Produto</th>
                <th>Preço</th>
                <th>Categoria</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>

              {produtosPagina.map(produto => (

                <tr key={produto.id}>

                  <td>{produto.id}</td>
                  <td>{produto.nome}</td>
                  <td>R$ {produto.preco}</td>
                  <td>{produto.categoria}</td>
                  <td className="status">Popular</td>

                  <td className="acoes">

                    <button
                      className="btn visualizar"
                      onClick={() => setProdutoSelecionado(produto)}
                    >
                      Ver
                    </button>

                    <button
                      className="btn editar"
                      onClick={() => setprodutoEditado(produto)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn excluir"
                      onClick={() => setProdutoExcluir(produto)}
                    >
                      Excluir
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

      {errosUsuarios && <p>Erro ao carregar usuários</p>}

      <div className="admin-table">
        {loadingUsuarios && (
          <div className="skeleton-container">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton-row"></div>
            ))}
          </div>
        )}

        { tipo == "usuarios" && !loadingUsuarios && (
          <table>
            <thead>
              <tr>
                <th>ID: </th>
                <th>Nome: </th>
                <th>Email: </th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map(usuario => (
                <tr>
                  <td>{usuario.id}</td>
                  <td>{usuario.nome}</td>
                  <td>{usuario.email}</td>
                  <td className="acoes">
                    <button 
                      className="btn visualizar"
                      onClick={() => setUsuarioSelecionado(usuario)}
                    >
                      Visualizar
                    </button>
                    <button
                      className="btn editar"
                      onClick={() => setUsuarioEditado(usuario)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn excluir"
                      onClick={() => setUsuarioExcluir(usuario)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>


      {/* PAGINAÇÃO */}

      {
        tipo === "produtos" && totalPaginas > 1 && (

          <div className="paginacao">

            {[...Array(totalPaginas)].map((_, i) => (

              <button
                key={i}
                className={pagina === i + 1 ? "pagina ativa" : "pagina"}
                onClick={() => setPagina(i + 1)}
              >
                {i + 1}
              </button>

            ))}

          </div>

        )
      }


      {/* MODAL VISUALIZAR */}

      { produtoSelecionado && (
        <div className="modal">
          <div className="modal-card">
            <h2>{produtoSelecionado.nome}</h2>
            <p><b>ID:</b> {produtoSelecionado.id}</p>
            <p><b>Preço:</b> R$ {produtoSelecionado.preco}</p>
            <p><b>Categoria:</b> {produtoSelecionado.categoria}</p>
            <p><b>Status:</b> Popular</p>

            <button
              className="btn fechar"
              onClick={() => setProdutoSelecionado(null)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      { usuarioSelecionado && (
        <div className="modal">
          <div className="modal-card">
            <h2>{usuarioSelecionado.nome}</h2>
            <p><b>ID: </b>{usuarioSelecionado.id}</p>
            <p><b>Nome: </b>{usuarioSelecionado.nome}</p>
            <p><b>Email: </b>{usuarioSelecionado.email}</p>
            <button
              className="btn fechar"
              onClick={() => setUsuarioSelecionado(null)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {produtoEditado &&
        <div className="modal">
          <div className="modal-card">
            <EditProdutoCard produto={produtoEditado} onClose={() => setprodutoEditado(null)} />
          </div>
        </div>
      }
      {produtoExcluir &&
        <div className="modal">
          <div className="modal-card">
            <ExcluirProdutoCard produto={produtoExluir} onClose={() => setProdutoExcluir(null)} />
          </div>
        </div>
      }

      {usuarioEditado && 
        <div className="modal">
          <div className="modal-card">
            <EditarClient usuario={usuarioEditado} onClose={() => setUsuarioEditado(null)} />
          </div>
        </div>
      }

      {usuarioExcluir && 
        <div className="modal">
          <div className="modal-card">
            <ExcluirClient usuario={usuarioExcluir} onClose={() => setUsuarioExcluir(null)} />
          </div>
        </div>
      }

    </div >
  );

}
