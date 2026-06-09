CREATE TABLE IF NOT EXISTS admission_enquiries (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  submitted_at   TEXT    NOT NULL,
  parent_name    TEXT    NOT NULL,
  phone          TEXT    NOT NULL,
  email          TEXT,
  address        TEXT    NOT NULL,
  child_name     TEXT    NOT NULL,
  dob            TEXT    NOT NULL,
  gender         TEXT    NOT NULL,
  class_applying TEXT    NOT NULL,
  message        TEXT
);
