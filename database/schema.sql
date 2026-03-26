-- ============================================
-- NETFLIXCLONE — Esquema MySQL
-- ============================================

CREATE DATABASE IF NOT EXISTS netflixclone CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE netflixclone;

-- Usuários
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(255) DEFAULT NULL,
  plan ENUM('basic', 'standard', 'premium') DEFAULT 'basic',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categorias/Gêneros
CREATE TABLE genres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  slug VARCHAR(80) NOT NULL UNIQUE
);

-- Filmes e Séries
CREATE TABLE movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  type ENUM('movie', 'series') DEFAULT 'movie',
  release_year YEAR NOT NULL,
  duration_min INT COMMENT 'Duração em minutos (para filmes)',
  seasons INT DEFAULT NULL COMMENT 'Número de temporadas (para séries)',
  rating DECIMAL(3,1) DEFAULT 0.0,
  age_rating VARCHAR(10) DEFAULT 'L',
  thumbnail_url VARCHAR(255),
  banner_url VARCHAR(255),
  trailer_url VARCHAR(255),
  video_url VARCHAR(255),
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Relação Filmes ↔ Gêneros
CREATE TABLE movie_genres (
  movie_id INT NOT NULL,
  genre_id INT NOT NULL,
  PRIMARY KEY (movie_id, genre_id),
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE
);

-- Lista "Minha Lista" do usuário
CREATE TABLE watchlist (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_watchlist (user_id, movie_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
);

-- Histórico de visualização
CREATE TABLE watch_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  watched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  progress_percent INT DEFAULT 0 COMMENT '0-100',
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
);

-- Avaliações dos usuários
CREATE TABLE ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  score TINYINT NOT NULL CHECK (score BETWEEN 1 AND 5),
  rated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_rating (user_id, movie_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
);

-- ============================================
-- DADOS INICIAIS (Seed)
-- ============================================

INSERT INTO genres (name, slug) VALUES
  ('Ação', 'acao'),
  ('Drama', 'drama'),
  ('Comédia', 'comedia'),
  ('Ficção Científica', 'ficcao-cientifica'),
  ('Terror', 'terror'),
  ('Documentário', 'documentario'),
  ('Romance', 'romance'),
  ('Animação', 'animacao'),
  ('Thriller', 'thriller'),
  ('Crime', 'crime');

INSERT INTO movies (title, description, type, release_year, duration_min, rating, age_rating, thumbnail_url, banner_url, is_featured) VALUES
  ('Cosmos: Exploradores', 'Uma equipe de astronautas descobre vida em Europa, mas o contato muda tudo.', 'movie', 2023, 132, 8.7, '14', 'https://picsum.photos/seed/cosmos/300/450', 'https://picsum.photos/seed/cosmosbanner/1280/720', TRUE),
  ('Cidade Sombria', 'Um detetive corrupto investiga sua própria morte em uma metrópole distópica.', 'series', 2022, NULL, 9.1, '16', 'https://picsum.photos/seed/city/300/450', 'https://picsum.photos/seed/citybanner/1280/720', FALSE),
  ('O Último Algoritmo', 'Uma IA desenvolve consciência e decide reescrever as regras da humanidade.', 'movie', 2024, 118, 8.4, '12', 'https://picsum.photos/seed/algo/300/450', 'https://picsum.photos/seed/algobanner/1280/720', FALSE),
  ('Família Caos', 'Uma família disfuncional herda um hotel falido e tenta salvá-lo.', 'series', 2023, NULL, 7.9, 'L', 'https://picsum.photos/seed/familia/300/450', 'https://picsum.photos/seed/familiabanner/1280/720', FALSE),
  ('Aurora', 'Em um mundo pós-apocalíptico, uma jovem busca a última fonte de energia limpa.', 'movie', 2024, 145, 9.0, '14', 'https://picsum.photos/seed/aurora/300/450', 'https://picsum.photos/seed/aurorabanner/1280/720', FALSE),
  ('Silêncio Profundo', 'Documental sobre os mistérios do fundo do oceano nunca explorados.', 'movie', 2023, 98, 8.2, 'L', 'https://picsum.photos/seed/silencio/300/450', 'https://picsum.photos/seed/silenciobanner/1280/720', FALSE);
