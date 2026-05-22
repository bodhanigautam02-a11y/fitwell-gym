const mongoose = require('mongoose');

const uri = "mongodb+srv://fitwell_db_user:XshsApp4t4XS21EY@cluster01.earxxdv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster01";

mongoose.connect(uri)
  .then(() => {
    console.log("SUCCESS! Connected to Cluster01.");
    process.exit(0);
  })
  .catch(err => {
    console.error("FAIL:", err.message);
    process.exit(1);
  });
