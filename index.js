const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');

//load config from .env file
require('dotenv').config();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(
    path.join(__dirname, 'public')
));

//import routes for todo api
const todoRoutes = require('./routes/todos');

//mount the todo API routes
app.use('/api/v1', todoRoutes);

app.listen(PORT, ()=>{

    console.log(`app is running successfully at ${PORT}`);

})

//connect DB
const dbConnect = require('./config/database');
dbConnect();

app.get('/', (req, res)=>{

    res.send('<h1>This is home page</h1>')

})