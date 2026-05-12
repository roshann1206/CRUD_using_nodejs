const express = require('express');

module.exports = (dbPool) => {
    const router = express.Router();

    router.all('/', async (req, res) => {
        const tableName = req.query.tableName || req.body.tableName;
        const targetId  = req.query.id || req.body.id;

        if(!tableName || !targetId)
        { 
            return res.send("0"); 
        }

        try
        {
            const [, tableFields] = await dbPool.query(`SELECT * FROM ${tableName} LIMIT 1`);
            const primaryKeyColumn = tableFields[0].name;

            const deleteQuery = `DELETE FROM ${tableName} WHERE ${primaryKeyColumn} = ?`;
            const [queryResult] = await dbPool.execute(deleteQuery, [targetId]);

            res.send(queryResult.affectedRows > 0 ? "1" : "0");
        }
        catch(error)
        {
            console.error("Delete Error:", error);
            res.send("0");
        }
    });
    return router;
};