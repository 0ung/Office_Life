-- MySQL 8.0.16+. Monetary values in KRW 10,000 units. Run in an empty database.
SET NAMES utf8mb4;
CREATE TABLE players (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  auth_subject VARBINARY(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE runs (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  player_id BIGINT UNSIGNED NOT NULL,
  character_name VARCHAR(32) NOT NULL,
  gender ENUM('M','F') NOT NULL,
  route ENUM('college','direct') NOT NULL,
  age TINYINT UNSIGNED NOT NULL CHECK(age BETWEEN 20 AND 60),
  game_month TINYINT UNSIGNED NOT NULL CHECK(game_month BETWEEN 1 AND 12),
  phase VARCHAR(24) NOT NULL,
  job_code VARCHAR(32),
  company_code VARCHAR(32),
  rank_no TINYINT UNSIGNED CHECK(rank_no BETWEEN 0 AND 9),
  hp TINYINT UNSIGNED NOT NULL CHECK(hp <= 100),
  expertise TINYINT UNSIGNED NOT NULL CHECK(expertise <= 100),
  social TINYINT UNSIGNED NOT NULL CHECK(social <= 100),
  stress TINYINT UNSIGNED NOT NULL CHECK(stress <= 100),
  annual_salary INT UNSIGNED NOT NULL DEFAULT 0,
  assets BIGINT NOT NULL,
  performance INT NOT NULL DEFAULT 0,
  state_version INT UNSIGNED NOT NULL,
  revision BIGINT UNSIGNED NOT NULL DEFAULT 0,
  snapshot JSON NOT NULL,
  ending_code VARCHAR(64),
  updated_at TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  FOREIGN KEY(player_id) REFERENCES players(id),
  INDEX saves(player_id, updated_at),
  INDEX collection(player_id, ending_code),
  CHECK ((phase='end') = (ending_code IS NOT NULL))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Write a decision and its snapshot together, UPDATE runs WHERE id=? AND revision=?.
CREATE TABLE decisions (
  run_id BIGINT UNSIGNED NOT NULL,
  revision BIGINT UNSIGNED NOT NULL,
  request_id BINARY(16) NOT NULL,
  month_index SMALLINT UNSIGNED NOT NULL CHECK(month_index < 480),
  kind VARCHAR(24) NOT NULL,
  event_code VARCHAR(64),
  choice_code VARCHAR(64) NOT NULL,
  effects JSON NOT NULL,
  PRIMARY KEY(run_id, revision),
  UNIQUE(run_id, request_id),
  UNIQUE(run_id, event_code),
  FOREIGN KEY(run_id) REFERENCES runs(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE run_traits (
  run_id BIGINT UNSIGNED NOT NULL,
  trait_code VARCHAR(48) NOT NULL,
  acquired_age TINYINT UNSIGNED NOT NULL,
  cause JSON NOT NULL,
  PRIMARY KEY(run_id, trait_code),
  UNIQUE(run_id, acquired_age),
  FOREIGN KEY(run_id) REFERENCES runs(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE annual_reviews (
  run_id BIGINT UNSIGNED NOT NULL,
  age TINYINT UNSIGNED NOT NULL,
  grade VARCHAR(8) NOT NULL,
  company_code VARCHAR(32) NOT NULL,
  rank_no TINYINT UNSIGNED NOT NULL,
  annual_salary INT UNSIGNED NOT NULL,
  promoted BOOLEAN NOT NULL,
  PRIMARY KEY(run_id, age),
  FOREIGN KEY(run_id) REFERENCES runs(id) ON DELETE CASCADE
) ENGINE=InnoDB;