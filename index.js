const express = require('express');
const connection = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

connection();

app.use("/students", require("./Routers/StudentRouter"));

app.use("/todo", require("./Routers/TodoRouter"));


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT}`);
});
