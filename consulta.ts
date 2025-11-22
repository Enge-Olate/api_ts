import pool from "./db";

const getTable = async(tableName: string) => {
    const client = await pool.connect();
    console.log(`Connected to the database. Fetching data from table: ${tableName}`);
}

getTable('clima');