const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

require('./models/TeacherpositionModel');
require('./models/TeacherModel');
require('./models/UserModel');

const teacherRoutes = require('./routes/TeacherRoutes');
const teacherPositionRoutes = require('./routes/TeacherpositionRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/teachers', teacherRoutes);
app.use('/teacher-positions', teacherPositionRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Teacher Management API is running!' });
});

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/teacher_management';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });