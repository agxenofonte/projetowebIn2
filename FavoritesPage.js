import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaTrashAlt } from 'react-icons/fa';

function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  // Função para carregar os favoritos do localStorage
  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(storedFavorites);
  }, []);

  // Função para remover favorito
  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(fav => fav.id !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  return (
    <Container>
      <Row>
        <Col>
          <h2>Pilotos Favoritos</h2>
          {favorites.length === 0 ? (
            <p>Nenhum piloto favoritado ainda.</p>
          ) : (
            <div>
              {favorites.map(fav => (
                <div key={fav.id}>
                  <h5>{fav.name}</h5>
                  <Button variant="danger" onClick={() => removeFavorite(fav.id)}>
                    Remover <FaTrashAlt />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default FavoritesPage;
