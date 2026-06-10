import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);

  useEffect(() => {
    const cargarPokemon = async () => {
      try {
        const respuesta = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=20"
        );

        const data = await respuesta.json();

        const detalles = await Promise.all(
          data.results.map(async (poke) => {
            const res = await fetch(poke.url);
            return await res.json();
          })
        );

        setPokemon(detalles);
      } catch (err) {
        setError("Error al cargar los Pokémon"+ err.message);
      } finally {
        setLoading(false);
      }
    };

    cargarPokemon();
  }, []);

  const pokemonFiltrados = pokemon.filter((poke) =>
    poke.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <h1>Pokédex</h1>

      <form className="formu">
        <input
          type="text"
          className="inputNom"
          placeholder="Buscar Pokémon..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <button type="button" className="PokeballBoton">
          <img
            src="src/assets/Poké_Ball_icon.svg.png"
            alt="Pokeball"
            className="pokeball"
          />
        </button>
      </form>

      {loading && <h2>Cargando Pokémon...</h2>}

      {error && <h2>{error}</h2>}

      {!loading && !error && (
        <div className="divContenedor">
          {pokemonFiltrados.map((poke) => (
            <div
              key={poke.id}
              className="card"
              onClick={() => setPokemonSeleccionado(poke)}
            >
              <h2>
                {poke.name.charAt(0).toUpperCase() + poke.name.slice(1)}
              </h2>

              <img
                src={poke.sprites.front_default}
                alt={poke.name}
              />

              <p>#{poke.id}</p>

              <p>
                Tipo:{" "}
                {poke.types
                  .map((tipo) => tipo.type.name)
                  .join(", ")}
              </p>
            </div>
          ))}
        </div>
      )}

      {pokemonSeleccionado && (
        <div
          className="blurFondo"
          onClick={() => setPokemonSeleccionado(null)}
        ></div>
      )}

      {pokemonSeleccionado && (
        <div
          className="modal"
          onClick={(e) => e.stopPropagation()}
        >
          <h2>
            {pokemonSeleccionado.name.charAt(0).toUpperCase() +
              pokemonSeleccionado.name.slice(1)}
          </h2>

          <img
            src={pokemonSeleccionado.sprites.front_default}
            alt={pokemonSeleccionado.name}
          />

          <p>
            <strong>Número Pokédex:</strong>{" "}
            {pokemonSeleccionado.id}
          </p>

          <p>
            <strong>Tipo:</strong>{" "}
            {pokemonSeleccionado.types
              .map((t) => t.type.name)
              .join(", ")}
          </p>

          <p>
            <strong>Altura:</strong>{" "}
            {pokemonSeleccionado.height}
          </p>

          <p>
            <strong>Peso:</strong>{" "}
            {pokemonSeleccionado.weight}
          </p>

          <p>
            <strong>Experiencia base:</strong>{" "}
            {pokemonSeleccionado.base_experience}
          </p>

          <button
            onClick={() => setPokemonSeleccionado(null)}
          >
            Cerrar
          </button>
        </div>
      )}
    </>
  );
}

export default App;