const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db.js');
const noteRoutes = require('./routes/noteRoutes.js');
const userRoutes = require('./routes/userRoutes.js');
const cors = require('cors');
// connectDB();
const PORT = process.env.PORT;
const app = express();
app.use(cors({origin: 'http://localhost:3000', credential: true}));
app.use(express.json());

app.use('/api', noteRoutes);
app.use('/user',userRoutes);
app.get('/', (req, res) => {
  res.send('Hello Aman .... !');
});


// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });


const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

start();

