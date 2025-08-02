const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const courseRoutes = require('./routes/courseRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');

app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     app.listen(process.env.PORT || 5000, () => console.log("Server running"));
//   })
//   .catch(err => console.log(err));
mongoose.connect("mongodb://localhost:27017/LMS", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console. log("Connected to MongoDB"))
.catch((err) => console.log("MongoDB connection error:", err));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));