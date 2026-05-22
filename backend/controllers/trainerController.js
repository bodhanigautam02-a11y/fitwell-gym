// Using an in-memory array for trainers to avoid database connection issues during demo
const mockTrainers = [
  { _id: 't1', name: 'Marcus Sterling', email: 'marcus@fitwellgym.com', specialization: 'Strength & Hypertrophy', experience: 8, bio: 'Former competitive bodybuilder focusing on pure muscle mass and form.' },
  { _id: 't2', name: 'Sarah Jenkins', email: 'sarah@fitwellgym.com', specialization: 'HIIT & Fat Loss', experience: 5, bio: 'High energy coach that will push your cardiovascular limits.' },
  { _id: 't3', name: 'David Chen', email: 'david@fitwellgym.com', specialization: 'Mobility & Core', experience: 12, bio: 'Specialist in functional movement, flexibility, and core stability.' },
  { _id: 't4', name: 'Elena Rodriguez', email: 'elena@fitwellgym.com', specialization: 'Powerlifting', experience: 6, bio: 'Focuses on the big three lifts: Squat, Bench, and Deadlift.' },
  { _id: 't5', name: 'James "Iron" Wood', email: 'james@fitwellgym.com', specialization: 'Athletic Conditioning', experience: 10, bio: 'Trains athletes for explosive power and peak physical performance.' },
  { _id: 't6', name: 'Maya Patel', email: 'maya@fitwellgym.com', specialization: 'Yoga & Recovery', experience: 7, bio: 'Ensures your muscles recover properly while building immense core strength.' }
];

// Get all trainers
exports.getTrainers = async (req, res) => {
  try {
    // Return the hardcoded array instead of querying the disconnected DB
    res.json(mockTrainers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new trainer
exports.createTrainer = async (req, res) => {
  try {
    const newTrainer = {
      _id: 't' + (mockTrainers.length + 1),
      name: req.body.name,
      email: req.body.email,
      specialization: req.body.specialization,
      experience: req.body.experience,
      bio: req.body.bio
    };
    mockTrainers.push(newTrainer);
    res.status(201).json(newTrainer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
