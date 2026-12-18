import { pool } from "../config/db.js";

export const createContact = async ({
  name,
  email,
  company,
  service,
  budget,
  message,
}) => {
  const result = await pool.query(
    `INSERT INTO contacts
      (name, email, company, service, budget, message)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      name,
      email,
      company || null,
      service,
      budget || null,
      message,
    ]
  );

  return result.rows[0];
};