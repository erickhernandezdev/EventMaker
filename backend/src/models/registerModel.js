import { getConnection, executeQuery } from "../config/database.js";

export async function getUserByIdFromDB(userId) {
    const connection = await getConnection();
    const result = await executeQuery("SELECT * FROM users WHERE id = :id", [userId]);
    await connection.close();
    return result.rows[0];
}


