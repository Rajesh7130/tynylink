import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import linksRouter from './routes/links.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set('view engine', 'ejs');
app.set('views', path.join(path.resolve(), 'src/views'));

// Static folder
app.use(express.static('public'));

// Routes
app.use('/', linksRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});

