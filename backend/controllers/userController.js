exports.selectTrainer = async (req, res) => {
  try {
    const { userId, trainerId, plan } = req.body;
    
    if (!global.usersDb) return res.status(500).json({ message: 'Database not initialized' });

    const userIndex = global.usersDb.findIndex(u => u._id === userId);
    if (userIndex === -1) return res.status(404).json({ message: 'User not found' });
    
    global.usersDb[userIndex].selectedTrainer = trainerId;
    global.usersDb[userIndex].selectedPlan = plan;
    
    const user = global.usersDb[userIndex];
    res.json({ user: { id: user._id, name: user.name, email: user.email, selectedTrainer: user.selectedTrainer, selectedPlan: user.selectedPlan, stats: user.stats }});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = global.usersDb.find(u => u._id === userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: { id: user._id, name: user.name, email: user.email, selectedTrainer: user.selectedTrainer, selectedPlan: user.selectedPlan, stats: user.stats }});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.logWorkout = async (req, res) => {
  try {
    const { userId, workoutName, durationMinutes, caloriesBurned } = req.body;
    const userIndex = global.usersDb.findIndex(u => u._id === userId);
    if (userIndex === -1) return res.status(404).json({ message: 'User not found' });
    
    let stats = global.usersDb[userIndex].stats || { calories: 0, steps: 0, sessionsDone: 0, recentActivity: [] };
    
    stats.calories += caloriesBurned;
    stats.sessionsDone += 1;
    stats.recentActivity.unshift(`${new Date().toLocaleDateString('en-US', {weekday: 'short'})} - ${workoutName} (${durationMinutes} min)`);
    
    // keep only last 3 activities
    if (stats.recentActivity.length > 3) stats.recentActivity = stats.recentActivity.slice(0, 3);
    
    global.usersDb[userIndex].stats = stats;
    
    res.json({ message: 'Workout logged successfully', stats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.logNutrition = async (req, res) => {
  try {
    const { userId, calories } = req.body;
    const userIndex = global.usersDb.findIndex(u => u._id === userId);
    if (userIndex === -1) return res.status(404).json({ message: 'User not found' });
    
    let stats = global.usersDb[userIndex].stats || { calories: 0, steps: 0, sessionsDone: 0, recentActivity: [] };
    stats.calories += calories;
    
    global.usersDb[userIndex].stats = stats;
    
    res.json({ message: 'Nutrition logged successfully', stats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
