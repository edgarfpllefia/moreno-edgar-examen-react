import { useState } from "react";

function Post({ datos, setDatos }) {
  const [editandoId, setEditandoId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editViews, setEditViews] = useState("");
  const [filtrado, setFiltrado] = useState("");

  async function eliminar(id) {
    try {
      await fetch(`http://localhost:3000/posts/${id}`, {
        method: "DELETE",
      });

      const nuevosDatos = datos.filter((d) => d.id !== id);
      setDatos(nuevosDatos);
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  }

  function iniciarEdicion(post) {
    setEditandoId(post.id);
    setEditTitle(post.title);
    setEditViews(post.views);
  }

  function cancelarEdicion() {
    setEditandoId(null);
    setEditTitle("");
    setEditViews("");
  }

  async function guardarEdicion(id) {
    try {
      const datosActualizados = {
        title: editTitle,
        views: editViews,
      };

      const response = await fetch(`http://localhost:3000/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datosActualizados),
      });

      const postActualizado = await response.json();
      const nuevosDatos = datos.map((d) => (d.id === id ? postActualizado : d));
      setDatos(nuevosDatos);

      cancelarEdicion();
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  }

  // ✅ Filtrar los datos según el input
  const datosFiltrados = datos.filter((d) =>
    d.title.toLowerCase().includes(filtrado.toLowerCase()),
  );

  return (
    <div>
      {/* ✅ Input de búsqueda */}
      <label>Buscar:</label>
      <input
        type="text"
        value={filtrado}
        onChange={(e) => setFiltrado(e.target.value)}
        placeholder="Buscar por título..."
      />

      {/* ✅ Mapear datosFiltrados en vez de datos */}
      {datosFiltrados.map((d) => (
        <div
          style={{ display: "flex", gap: "20px", alignItems: "center" }}
          key={d.id}
        >
          {editandoId === d.id ? (
            <>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <input
                type="number"
                value={editViews}
                onChange={(e) => setEditViews(e.target.value)}
              />
              <button onClick={() => guardarEdicion(d.id)}>Guardar</button>
              <button onClick={cancelarEdicion}>Cancelar</button>
            </>
          ) : (
            <>
              <p>{d.title}</p>
              <p>{d.views}</p>
              <button onClick={() => iniciarEdicion(d)}>Editar</button>
              <button onClick={() => eliminar(d.id)}>Eliminar</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default Post;
