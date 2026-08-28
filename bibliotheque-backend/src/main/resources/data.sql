-- ============================================================
-- Données d'exercice — exécuté à chaque démarrage du backend
-- Hibernate crée d'abord les tables (ddl-auto=update),
-- puis data.sql insère les données manquantes.
-- ============================================================

-- L1 à L5 (ON CONFLICT sur book_id = primary key)
INSERT INTO "Books" (book_id, book_name, book_author, book_genre, no_of_copies)
VALUES
    (1, 'L1', 'Auteur L1', 'Genre L1', 1),
    (2, 'L2', 'Auteur L2', 'Genre L2', 0),
    (3, 'L3', 'Auteur L3', 'Genre L3', 0),
    (4, 'L4', 'Auteur L4', 'Genre L4', 0),
    (5, 'L5', 'Auteur L5', 'Genre L5', 0)
ON CONFLICT (book_id) DO UPDATE SET
    book_name = EXCLUDED.book_name,
    book_author = EXCLUDED.book_author,
    book_genre = EXCLUDED.book_genre,
    no_of_copies = EXCLUDED.no_of_copies;

-- Emprunts de A3 sur L2-L5 (un seul par livre)
-- On supprime d'abord les anciens, puis on réinsère
DELETE FROM "Borrow" WHERE user_id = 4 AND book_id IN (2, 3, 4, 5);

INSERT INTO "Borrow" (borrow_id, book_id, user_id, issue_date, due_date)
VALUES
    (1, 2, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (2, 3, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (3, 4, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (4, 5, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days')
ON CONFLICT (borrow_id) DO NOTHING;

-- Réservations — supprimer les anciennes, réinsérer
DELETE FROM "Reservation" WHERE statut = 'EN_ATTENTE';

INSERT INTO "Reservation" (book_id, adherent_id, date_reservation, date_expiration, statut)
VALUES
    (2, 2, CURRENT_TIMESTAMP - INTERVAL '2 days', CURRENT_TIMESTAMP + INTERVAL '5 days', 'EN_ATTENTE'),
    (2, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE'),
    (3, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE'),
    (4, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE');
