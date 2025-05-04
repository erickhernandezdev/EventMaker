// Modificado de https://www.oracle.com/database/technologies/appdev/quickstartnodejs.html#linux-tab
import oracledb from 'oracledb';
import dotenv from 'dotenv';

dotenv.config();

async function runApp() {
    let connection;
    try {
        oracledb.initOracleClient({ walletLocation: process.env.DB_WALLER_LOCATION });
        console.log("Wallet location:", process.env.DB_WALLER_LOCATION);
        // Use the connection string copied from the cloud console
        connection = await oracledb.getConnection({
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            connectionString: process.env.DB_CONNECTION_STRING
        });

        // Create a table
        await connection.execute(`begin execute immediate 'drop table nodetab'; exception when others then if sqlcode <> -942 then raise; end if; end;`);
        await connection.execute(`create table nodetab (id number, data varchar2(20))`);

        // Insert some rows
        const sql = `INSERT INTO nodetab VALUES (:1, :2)`;
        const binds = [[1, "First"], [2, "Second"], [3, "Third"], [4, "Fourth"], [5, "Fifth"], [6, "Sixth"], [7, "Seventh"]];
        await connection.executeMany(sql, binds);
        // connection.commit(); // uncomment to make data persistent

        // Now query the rows back
        const result = await connection.execute(`SELECT * FROM nodetab`);
        console.dir(result.rows, { depth: null });
    } catch (err) {
        console.error(err);
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
}
runApp();