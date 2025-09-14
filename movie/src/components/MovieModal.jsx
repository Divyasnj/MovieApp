import React from 'react';

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  const trailer = movie.videos.results.find(
    (vid) => vid.type === 'Trailer' && vid.site === 'YouTube'
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 overflow-auto">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-dark-100 p-6 rounded-xl max-w-3xl w-full relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white text-xl font-bold"
          >
            ✕
          </button>

          <h2 className="text-3xl font-bold text-white mb-4">{movie.title}</h2>
          <p className="text-gray-200 mb-2">{movie.overview}</p>
          <p className="text-gray-400 mb-2">
            <strong>Genres:</strong> {movie.genres.map((g) => g.name).join(', ')}
          </p>
          <p className="text-gray-400 mb-2">
            <strong>Release Date:</strong> {movie.release_date}
          </p>
          <p className="text-gray-400 mb-4">
            <strong>Runtime:</strong> {movie.runtime} min
          </p>

          {trailer && (
            <div className="aspect-video mb-4">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title="Trailer"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          )}

          <h3 className="text-white mt-4 font-semibold">Cast:</h3>
          <ul className="text-gray-200">
            {movie.credits.cast.slice(0, 5).map((c) => (
              <li key={c.cast_id}>
                {c.name} as {c.character}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
