-- ============================================================
-- Ajout L4 et L5 + données d'exercice
-- Exécuter dans PostgreSQL après le docker compose up
-- ============================================================

-- Ajouter L4 et L5
INSERT INTO "Books" (book_id, book_name, book_author, book_genre, no_of_copies)
VALUES
    (4, 'Germinal',      'Émile Zola',        'Roman',  0),
    (5, 'Madame Bovary', 'Gustave Flaubert',   'Roman',  0)
ON CONFLICT (book_id) DO NOTHING;

-- Rendre L2 et L3 indisponibles (empruntés) si pas déjà fait
UPDATE "Books" SET no_of_copies = 0 WHERE book_id IN (2, 3);

-- ============================================================
-- Emprunts : A3 (userId=4) détient L2 à L5
-- ============================================================
INSERT INTO "Borrow" (borrow_id, book_id, user_id, issue_date, due_date)
VALUES
    (1, 2, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (2, 3, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (3, 4, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days'),
    (4, 5, 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP + INTERVAL '4 days')
ON CONFLICT (borrow_id) DO NOTHING;

-- ============================================================
-- Réservations : A1 sur L2, A2 sur L2+L3+L4 (quota atteint)
-- ============================================================
INSERT INTO "Reservation" (book_id, adherent_id, date_reservation, date_expiration, statut)
VALUES
    (2, 2, CURRENT_TIMESTAMP - INTERVAL '2 days', CURRENT_TIMESTAMP + INTERVAL '5 days', 'EN_ATTENTE'),
    (2, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE'),
    (3, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE'),
    (4, 3, CURRENT_TIMESTAMP - INTERVAL '1 day',  CURRENT_TIMESTAMP + INTERVAL '6 days', 'EN_ATTENTE')
ON CONFLICT DO NOTHING;
