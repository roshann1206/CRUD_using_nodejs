const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const serverPort = 5050;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Configuration
const dbCredentials = {
    host: 'localhost',
    user: 'roshan1',
    password: 'Roshan1@##$$$',
    database: 'dbRoshan1'
};

const dbPool = mysql.createPool(dbCredentials);

// Routes
const saveRecord = require('./saveRecord');
const loadAll = require('./showAll');
const deleteRecord = require('./deleteRecord');

app.use('/api/records/save', saveRecord(dbPool));
app.use('/api/records/load', loadAll(dbPool));
app.use('/api/records/delete', deleteRecord(dbPool));

app.listen(serverPort, () => { console.log(`Server active on port-> ${serverPort}`); });