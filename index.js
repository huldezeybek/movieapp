const connectDB = require('./config/dbConn')
const cors = require('cors')
const corsOptions = require('./config/corsOptions')
const express = require('express');
const mongoose = require('mongoose');

const filmRoutes = require('./routes/filmRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express()
const port = 3000

connectDB()

app.use(cors(corsOptions))
app.use(express.json())

app.use('/api/films', filmRoutes)
app.use('/api/users', userRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})