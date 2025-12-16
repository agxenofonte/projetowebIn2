import React, { useState, useEffect } from "react";
import { FaHeart, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

function Home() {
  const [search, setSearch] = useState("");
  const [drivers, setDrivers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🔵 BUSCA NA OPEN F1 (SEM DUPLICAÇÃO)
  useEffect(() => {
    fetch("https://api.openf1.org/v1/drivers")
      .then((res) => res.json())
      .then((data) => {
        // 🔑 Normaliza pilotos únicos
        const uniqueDrivers = Array.from(
          new Map(
            data
              .filter((d) => d.full_name && d.driver_number)
              .map((driver) => [
                driver.driver_number,
                {
                  full_name: driver.full_name,
                  first_name: driver.first_name,
                  last_name: driver.last_name,
                  driver_number: driver.driver_number,
                  team_name: driver.team_name,
                  country_code: driver.country_code,
                  headshot_url: driver.headshot_url,
                },
              ])
          ).values()
        );

        setDrivers(uniqueDrivers);
        setFiltered([]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao buscar pilotos:", err);
        setLoading(false);
      });
  }, []);

  // 🔍 BUSCA APENAS AO PRESSIONAR ENTER
  const handleSearch = (e) => {
    if (e.key === "Enter") {
      const query = search.trim().toLowerCase();

      if (!query) return;

      const results = drivers.filter((driver) =>
        driver.full_name.toLowerCase().includes(query)
      );

      setFiltered(results);
      setSearchTriggered(true);
    }
  };

  // ❤️ FAVORITOS
  const addFavorite = (driver) => {
    const updated = [...favorites, driver];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <Container className="home-page">
      {/* HEADER */}
      <header>
        <h1>F1 Drivers</h1>
        <Link to="/favorites" className="fav-link">
          ⭐ Favoritos
        </Link>
      </header>

      {/* BUSCA */}
      <div className="search-area">
        <input
          type="text"
          placeholder="Digite o nome do piloto e pressione Enter"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
        />
        <button disabled>
          <FaSearch />
        </button>
      </div>

      {/* LOADING */}
      {loading && <p style={{ textAlign: "center" }}>Carregando pilotos...</p>}

      {/* RESULTADO */}
      {!loading && searchTriggered && (
        <>
          {filtered.length > 0 ? (
            <div id="results">
              {filtered.map((driver) => (
                <div key={driver.driver_number} className="driver-card">
                  {driver.headshot_url && (
                    <img
                      src={driver.headshot_url}
                      alt={driver.full_name}
                      className="driver-image"
                    />
                  )}

                  <h3>{driver.full_name}</h3>
                  <p>Equipe: {driver.team_name}</p>
                  <p>Nacionalidade: {driver.country_code}</p>

                  <button
                    className="fav-btn"
                    onClick={() => addFavorite(driver)}
                  >
                    <FaHeart /> Favoritar
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ textAlign: "center" }}>
              Nenhum piloto encontrado
            </p>
          )}
        </>
      )}
    </Container>
  );
}

export default Home;
