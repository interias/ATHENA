CREATE TABLE game_save (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    revision INTEGER NOT NULL,
    state_json TEXT NOT NULL
);

INSERT INTO game_save (id, revision, state_json) VALUES (1, 0, '{}');

PRAGMA user_version = 6;
