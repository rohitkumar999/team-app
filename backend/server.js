const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure uploads folder exists
if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads');
}

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/teamapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('✅ MongoDB connected');
}).catch((err) => {
  console.error('❌ MongoDB connection error:', err.message);
});

// Member Schema
const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, trim: true },
  roll: { type: String, required: true },
  year: { type: String, required: true },
  degree: { type: String, required: true },
  project: { type: String },
  hobbies: { type: String },
  certificate: { type: String },
  internship: { type: String },
  aboutYourAim: { type: String },
  image: { type: String },
  __v: { type: Number, default: 0 }
});

const Member = mongoose.model('Member', memberSchema);

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './uploads/'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + file.originalname.replace(/\s+/g, '-');
    cb(null, unique);
  },
});
const upload = multer({ storage });

// ─── ROUTES ─────────────────────────────────────────────────────────────────

// POST /members – Add a new member
app.post('/members', upload.single('image'), async (req, res) => {
  try {
    const { name, email, roll, year, degree, project, hobbies, certificate, internship, aboutYourAim } = req.body;

    if (!name || !roll || !year || !degree) {
      return res.status(400).json({ error: 'Name, Roll, Year and Degree are required.' });
    }

    const member = new Member({
      name,
      email,
      roll,
      year,
      degree,
      project,
      hobbies,
      certificate,
      internship,
      aboutYourAim,
      image: req.file ? `uploads/${req.file.filename}` : null,
    });

    await member.save();
    res.status(201).json({ message: 'Member added successfully', member });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /members – Get all members
app.get('/members', async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET / – backend home
app.get('/', (req, res) => {
  res.json({
    message: 'Team app backend is running',
    membersEndpoint: 'http://localhost:5000/members',
  });
});

// GET /members/:id – Get a single member
app.get('/members/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/members – alias
app.get('/api/members', async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/members/:id – alias
app.get('/api/members/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
