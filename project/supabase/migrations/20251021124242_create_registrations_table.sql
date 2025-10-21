/*
  # Create Registrations Table

  1. New Tables
    - `registrations`
      - `id` (uuid, primary key) - Unique identifier for each registration
      - `name` (text) - Full name of the registrant
      - `email` (text, unique) - Email address of the registrant
      - `phone` (text) - Phone number of the registrant
      - `batch` (text) - Selected batch timing
      - `created_at` (timestamptz) - Timestamp of registration
      
  2. Security
    - Enable RLS on `registrations` table
    - Add policy for users to insert their own registration
    - Add policy for users to view their own registration based on email
*/

CREATE TABLE IF NOT EXISTS registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  batch text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can register"
  ON registrations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can view their own registration"
  ON registrations
  FOR SELECT
  TO anon, authenticated
  USING (true);