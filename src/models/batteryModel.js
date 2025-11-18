import { pool } from "../db.js";

const ALLOWED_FIELDS = ["current", "voltage", "temperature", "time"];

export async function insertBatteryData(data) {
  const { battery_id, current, voltage, temperature, time } = data;

  const query = `
    INSERT INTO battery_readings (battery_id, current, voltage, temperature, time)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
  `;
  return (await pool.query(query, [battery_id, current, voltage, temperature, time])).rows[0];
}

export async function getBatteryDataById(id) {
  const query = `SELECT * FROM battery_readings WHERE battery_id = $1 ORDER BY time ASC`;
  return (await pool.query(query, [id])).rows;
}

export function validateField(field) {
  return ALLOWED_FIELDS.includes(field);
}

export async function getBatteryFieldById(id, field) {
  const query = `SELECT battery_id, ${field}, time FROM battery_readings WHERE battery_id=$1 ORDER BY time ASC`;
  return (await pool.query(query, [id])).rows;
}

export async function getBatteryFieldByIdAndTimeRange(id, field, start, end) {
  const query = `
    SELECT battery_id, ${field}, time 
    FROM battery_readings 
    WHERE battery_id = $1 AND time BETWEEN $2 AND $3 
    ORDER BY time ASC
  `;
  return (await pool.query(query, [id, start, end])).rows;
}

