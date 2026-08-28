-- ============================================================
-- Tables
-- ============================================================

CREATE TABLE IF NOT EXISTS role (
    role_id   SERIAL PRIMARY KEY,
    role_name VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS users (
    user_id   INTEGER PRIMARY KEY,
    username  VARCHAR(255),
    name      VARCHAR(255),
    password  VARCHAR(255)
);

CREATE SEQUENCE IF NOT EXISTS users_user_id_seq START WITH 50;

CREATE TABLE IF NOT EXISTS user_role (
    user_id INTEGER REFERENCES users(user_id),
    role_id INTEGER REFERENCES role(role_id),
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE IF NOT EXISTS "Books" (
    book_id       INTEGER PRIMARY KEY,
    book_name     VARCHAR(255),
    book_author   VARCHAR(255),
    book_genre    VARCHAR(255),
    no_of_copies  INTEGER
);

CREATE SEQUENCE IF NOT EXISTS books_book_id_seq START WITH 50;

CREATE TABLE IF NOT EXISTS "Borrow" (
    borrow_id   SERIAL PRIMARY KEY,
    book_id     INTEGER,
    user_id     INTEGER,
    issue_date  TIMESTAMP,
    return_date TIMESTAMP,
    due_date    TIMESTAMP
);

CREATE SEQUENCE IF NOT EXISTS borrow_borrow_id_seq START WITH 50;

CREATE TABLE IF NOT EXISTS "Reservation" (
    id                SERIAL PRIMARY KEY,
    book_id           INTEGER NOT NULL,
    adherent_id       INTEGER NOT NULL,
    date_reservation  TIMESTAMP,
    date_expiration   TIMESTAMP,
    statut            VARCHAR(50)
);

CREATE SEQUENCE IF NOT EXISTS reservation_id_seq START WITH 50;

-- ============================================================
-- Rôles : Admin = 1, User = 2
-- ============================================================

INSERT INTO role (role_id, role_name) VALUES (1, 'Admin')
    ON CONFLICT (role_id) DO UPDATE SET role_name = 'Admin';
INSERT INTO role (role_id, role_name) VALUES (2, 'User')
    ON CONFLICT (role_id) DO UPDATE SET role_name = 'User';

-- ============================================================
-- Users — Admin + A1, A2, A3
-- ============================================================

INSERT INTO users (user_id, username, name, password)
VALUES (1, 'admin', 'Administrateur',
        '$2a$10$RN5ij7XXjDpRBALhITW.2uzYGontX4U9c9ZRH5i3e.5l6RvkjZ696')
    ON CONFLICT (user_id) DO NOTHING;

INSERT INTO user_role (user_id, role_id) VALUES (1, 1)
    ON CONFLICT DO NOTHING;

INSERT INTO users (user_id, username, name, password)
VALUES
    (2, 'adherent1', 'A1', '$2a$10$RN5ij7XXjDpRBALhITW.2uzYGontX4U9c9ZRH5i3e.5l6RvkjZ696'),
    (3, 'adherent2', 'A2', '$2a$10$RN5ij7XXjDpRBALhITW.2uzYGontX4U9c9ZRH5i3e.5l6RvkjZ696'),
    (4, 'adherent3', 'A3', '$2a$10$RN5ij7XXjDpRBALhITW.2uzYGontX4U9c9ZRH5i3e.5l6RvkjZ696')
    ON CONFLICT (user_id) DO NOTHING;

INSERT INTO user_role (user_id, role_id) VALUES (2, 2), (3, 2), (4, 2)
    ON CONFLICT DO NOTHING;

-- ============================================================
-- L1 à L5
-- ============================================================

INSERT INTO "Books" (book_id, book_name, book_author, book_genre, no_of_copies)
VALUES
    (1, 'L1', 'Auteur L1', 'Genre L1', 1),
    (2, 'L2', 'Auteur L2', 'Genre L2', 0),
    (3, 'L3', 'Auteur L3', 'Genre L3', 0),
    (4, 'L4', 'Auteur L4', 'Genre L4', 0),
    (5, 'L5', 'Auteur L5', 'Genre L5', 0)
ON CONFLICT (book_id) DO NOTHING;

-- ============================================================
-- A3 détient L2 à L5
-- ============================================================

INSERT INTO "Borrow" (borrow_id, book_id, user_id, issue_date, due_date)
VALUES
    (1, 2, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (2, 3, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (3, 4, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (4, 5, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days')
ON CONFLICT (borrow_id) DO NOTHING;

-- ============================================================
-- Réservations A1 sur L2, A2 sur L2+L3+L4
-- ============================================================

INSERT INTO "Reservation" (book_id, adherent_id, date_reservation, date_expiration, statut)
VALUES
    (2, 2, CURRENT_TIMESTAMP - INTERVAL '2 days', CURRENT_TIMESTAMP + INTERVAL '5 days', 'EN_ATTENTE'),
    (2, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE'),
    (3, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE'),
    (4, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE')
ON CONFLICT DO NOTHING;
