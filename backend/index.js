const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');

dotenv.config(); 
console.log('AI key loaded:', process.env.AI_API_KEY?.slice(0, 4), '| length:', process.env.AI_API_KEY?.length);

const connectDB = require('./config/database');
connectDB();

require('./models/User');
require('./models/Resume');
require('./models/JobApplication');

const app = express();

app.set('trust proxy', process.env.NODE_ENV === 'production' ? 2 : false);

// API responses are personal, so no CDN may ever cache them
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

app.use(express.json());                          
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());             
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true, 
    exposedHeaders: ['Content-Disposition', 'X-Resume-Version'],
  })
);

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/resumes', require('./routes/resumeRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));

app.use(require('./middlewares/errorMiddleware'));

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ResumePilot API is running successfully!',
  });
});

// Routes get mounted here in later phases
// app.use('/api/auth', require('./routes/authRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});