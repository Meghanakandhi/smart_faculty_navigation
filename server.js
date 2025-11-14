const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');

const User = require('./models/User');
const Faculty = require('./models/Faculty');

// Simple admin credentials (for demo)
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

const app = express();

mongoose.connect('mongodb://localhost:27017/sfnavigation', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.static('public'));

// User authentication routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'login.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'views', 'login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'views', 'register.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'views', 'dashboard.html')));

// Faculty search user page
app.get('/searchpage', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'search.html'));
});

// User registration API
app.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) {
    return res.send('Please fill all fields and ensure password has at least 6 characters.');
  }
  if (await User.findOne({ email })) return res.send('Email already registered');
  await User.create({ name, email, password });
  res.redirect('/login');
});

// User login API
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (await User.findOne({ email, password })) return res.redirect('/dashboard');
  res.send('Invalid credentials');
});

// Faculty search API (fetch details by name)
app.get('/search', async (req, res) => {
  const name = req.query.name;
  if (!name) return res.status(400).send('Name is required');
  const faculty = await Faculty.findOne({ name: new RegExp(name, 'i') });
  if (!faculty) return res.status(404).send('Faculty not found');
  res.json(faculty);
});

// --- Autocomplete/Typeahead Search ---
app.get('/search-suggestions', async (req, res) => {
  const term = req.query.term;
  if (!term) return res.json([]);
  const results = await Faculty.find({ name: new RegExp(term, 'i') }).limit(10);
  res.json(results.map(f => f.name));
});

// --- ADMIN FUNCTIONALITY ---

// Admin login page
app.get('/admin-login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'adminlogin.html'));
});

// Admin login API
app.post('/admin-login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    res.cookie('admin', 'true', { httpOnly: true });
    return res.redirect('/adminpanel');
  }
  res.send('Invalid admin credentials');
});

// Admin panel HTML page (auth protected)
app.get('/adminpanel', (req, res) => {
  if (req.cookies.admin === 'true') {
    res.sendFile(path.join(__dirname, 'views', 'adminpanel.html'));
  } else {
    res.redirect('/admin-login');
  }
});

// Admin logout
app.get('/admin-logout', (req, res) => {
  res.clearCookie('admin');
  res.redirect('/admin-login');
});

// Admin: List all faculty for editing
app.get('/admin/faculty-list', async (req, res) => {
  if (req.cookies.admin !== 'true') return res.status(403).send('Unauthorized');
  const faculties = await Faculty.find({});
  res.json(faculties);
});

// Admin: Update faculty
app.post('/update-faculty', async (req, res) => {
  if (req.cookies.admin !== 'true') return res.status(403).send('Unauthorized');
  const { id, block, floor, designation, photoUrl } = req.body;
  try {
    await Faculty.findByIdAndUpdate(id, { block, floor, designation, photoUrl });
    res.send('Faculty details updated!');
  } catch(e) {
    res.status(500).send('Update failed');
  }
});

// Admin: Add new faculty
app.post('/add-faculty', async (req, res) => {
  if (req.cookies.admin !== 'true') return res.status(403).send('Unauthorized');
  const { name, designation, block, floor, photoUrl } = req.body;
  try {
    await Faculty.create({ name, designation, block, floor, photoUrl });
    res.send('Faculty added!');
  } catch(e) {
    res.status(500).send('Add failed');
  }
});

// Admin: Delete faculty
app.post('/delete-faculty', async (req, res) => {
  if (req.cookies.admin !== 'true') return res.status(403).send('Unauthorized');
  const { id } = req.body;
  try {
    await Faculty.findByIdAndDelete(id);
    res.send('Faculty deleted!');
  } catch(e) {
    res.status(500).send('Delete failed');
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
