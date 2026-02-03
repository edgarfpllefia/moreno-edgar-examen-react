import { useState } from "react";

function Form({ datos, setDatos }) {
  const [title, setTitle] = useState("");
  const [views, setViews] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const nuevoDato = {
      title: title,
      views: views,
    };

    try {
      // 1. Enviar al servidor
      const response = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nuevoDato),
      });

      const datoCreado = await response.json();

      // 2. Actualizar el estado local
      setDatos([...datos, datoCreado]);

      // 3. Limpiar el formulario
      setTitle("");
      setViews("");
    } catch (error) {
      console.error("Error al crear post:", error);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título"
        />
        <input
          type="number"
          value={views}
          onChange={(e) => setViews(e.target.value)}
          placeholder="Views"
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Form;
