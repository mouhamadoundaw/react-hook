import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { films } from '../Data';

function MovieDescription() {
  const { id } = useParams();
  const navigate = useNavigate();
  const film = films.find(f => f.id === Number(id));

  if (!film) return <div>Film non trouvé.</div>;

  return (
    <div style={{ textAlign: 'center', marginTop: 40 }}>
      <h2>{film.title}</h2>
      <img src={film.posterURL} alt={film.title} style={{ maxWidth: 300 }} />
      <p>{film.description}</p>
      <div>
        <iframe
          width="560"
          height="315"
          src={film.trailer}
          title={film.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <button onClick={() => navigate('/')}>Retour à l'accueil</button>
    </div>
  );
}

export default MovieDescription;