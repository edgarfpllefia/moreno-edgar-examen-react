import { useState, useEffect } from "react";
import Post from "./components/Post";
import Form from "./components/Form";

function App() {
  const [datos, setDatos] = useState(() => {
    const datosGuardados = localStorage.getItem("posts");
    if (datosGuardados) {
      return JSON.parse(datosGuardados);
    }
    return [];
  });

  const [login, setLogin] = useState(() => {
    return localStorage.getItem("usuario") !== null;
  });
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  // Guardar en localStorage cada vez que cambien los datos
  useEffect(() => {
    localStorage.setItem("datos", JSON.stringify(datos));
  }, [datos]);

  useEffect(() => {
    async function llamarApi() {
      const respuesta = await fetch("http://localhost:3000/posts");
      const respuestaJson = await respuesta.json();
      setDatos(respuestaJson);
    }
    llamarApi();
  }, []);

  async function loguearse(e) {
    e.preventDefault();

    try {
      const respuesta = await fetch("http://localhost:3000/users");
      const users = await respuesta.json();

      const usuarioEncontrado = users.find(
        (u) => u.username === usuario && u.password === password,
      );

      if (usuarioEncontrado) {
        setLogin(true);
        alert(`Bienvenido ${usuarioEncontrado.username}`);
        localStorage.setItem("usuario", JSON.stringify(usuarioEncontrado));
      } else {
        alert("Usuario o contraseña incorrecto");
      }
    } catch (error) {
      console.error("Error al conectar con la API: ", error);
      alert("Error al intentar iniciar sesión");
    }
  }
  function cerrarSesion() {
    setLogin(false);
    localStorage.removeItem("usuario");
  }

  return (
    <>
      {login ? (
        <div>
          <h1>Prueba</h1>
          <button onClick={cerrarSesion}>Logout</button>
          <Post datos={datos} setDatos={setDatos}></Post>
          <Form datos={datos} setDatos={setDatos}></Form>
        </div>
      ) : (
        <div>
          <h1>Inicia sesion para loguearte</h1>
          <form onSubmit={(e) => loguearse(e)}>
            <label htmlFor="Usuario">Usuario:</label>
            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
            />
            <label htmlFor="Contraseña">Contraseña:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button>Loguearse!</button>
          </form>
        </div>
      )}
    </>
  );
}

export default App;
