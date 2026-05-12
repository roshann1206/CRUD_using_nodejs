const express = require('express');

module.exports = (dbPool) => {
    const router = express.Router();

    router.all('/', async (req, res) => {
        const tableName = req.query.tableName || req.body.tableName;

        if(!tableName) return res.send("0");

        try
        {
            const [rows, tableFields] = await dbPool.query(`SELECT * FROM ${tableName} LIMIT 1`);
            const columnNames = tableFields.map(field => field.name);

            const activeColumns = [];
            const recordValues = [];
            const updateAssignments = [];

            columnNames.forEach((column, index) => {
                const receivedValue = req.query[column] || req.body[column] || "";
                activeColumns.push(column);
                recordValues.push(receivedValue);

                // Primary key (index 0) excluded from update clause
                if(index > 0)
                {
                    updateAssignments.push(`${column}=VALUES(${column})`);
                }
            });

            const upsertQuery = `
                INSERT INTO ${tableName} (${activeColumns.join(',')}) 
                VALUES (${activeColumns.map(() => '?').join(',')}) 
                ON DUPLICATE KEY UPDATE ${updateAssignments.join(',')}
            `;

            const [queryResult] = await dbPool.execute(upsertQuery, recordValues);
            res.send(queryResult.affectedRows >= 0 ? "1" : "0");
        }
        catch(error)
        {
            console.error("Save Error:", error);
            res.send("0");
        }
    });
    return router;
};