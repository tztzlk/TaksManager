import pool from "../db";
import crypto from "crypto";

function generateRandomToken(length: number): string {
  const buffer = crypto.randomBytes(length);
    return buffer.toString("hex");

}

function findUserByEmail(email: string) {
    return pool.query("SELECT * FROM users WHERE email = $1", [email])
        .then(result => result.rows[0]);
}

function createUser(email: string, passwordHash: string) {
    return pool.query(
        "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING *",
        [email, passwordHash]
    ).then(result => result.rows[0]);
}

function createRefreshToken(userId: string, expiresAt: Date) {
    const token = generateRandomToken(64);
    return pool.query(
        "INSERT INTO refresh_tokens (token, user_id, expires_at) VALUES ($1, $2, $3) RETURNING *",
        [token, userId, expiresAt]
    ).then(result => result.rows[0]);
}

function findRefreshToken(token: string) {
    return pool.query("SELECT * FROM refresh_tokens WHERE token = $1", [token])
        .then(result => result.rows[0]);
}

function deleteRefreshToken(token: string) {
    return pool.query("DELETE FROM refresh_tokens WHERE token = $1", [token]);
}

export {
    generateRandomToken,
    findUserByEmail,
    createUser,
    createRefreshToken,
    findRefreshToken,
    deleteRefreshToken
};      