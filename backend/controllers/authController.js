const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretgymkey';

// IN-MEMORY DATABASE (Hackathon Safe Mode)
global.usersDb = global.usersDb || [];
let nextUserId = 1;

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const existingUser = global.usersDb.find(u => u.email === email);
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const initialStats = {
      calories: 0,
      steps: 0,
      sessionsDone: 0,
      recentActivity: []
    };
    
    const user = { _id: String(nextUserId++), name, email, password: hashedPassword, selectedTrainer: null, selectedPlan: null, stats: initialStats };
    global.usersDb.push(user);
    
    console.log("\n=== NEW USER REGISTERED ===");
    console.log(`Name: ${name} | Email: ${email}`);
    console.log("Total Users in Database:", global.usersDb.length);
    
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = global.usersDb.find(u => u.email === email);
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
    
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, selectedTrainer: user.selectedTrainer, selectedPlan: user.selectedPlan, stats: user.stats } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllUsers = (req, res) => {
  // Returns all data in memory, hiding passwords for safety
  const safeUsers = global.usersDb.map(u => ({ id: u._id, name: u.name, email: u.email, selectedTrainer: u.selectedTrainer, selectedPlan: u.selectedPlan, stats: u.stats }));
  res.json({ totalUsers: safeUsers.length, users: safeUsers });
};
