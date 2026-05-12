const express = require('express');

module.exports = (dbPool) => {
    const router = express.Router();
    router.get('/', async (req, res) => {
        const tableName = req.query.tableName;
        if(!tableName)
        {
            return res.json({ success: false, error: "Table name is required" });
        }
        try
        {
            const [rows, tableFields] = await dbPool.query(`SELECT * FROM ${tableName}`);

            const headers = tableFields.map(field => field.name);
            const records = rows.map(row => Object.values(row));

            res.json({ columns: headers, data: records });
        }
        catch(error)
        {
            res.json({ success: false, error: error.message });
        }
    });
    return router;
};