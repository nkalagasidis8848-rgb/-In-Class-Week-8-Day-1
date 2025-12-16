// Import mongoose
const mongoose = require('mongoose');

// Configure mongoose
mongoose.set("strictQuery", true);
mongoose.connect('mongodb://localhost:27017/test');

// Check for connection issues
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
  console.log("We're connected!");
  
  // Step 1: Create a schema
  const fruitSchema = new mongoose.Schema({
    name: String
  });

  // Step 2: Create a model
  const Fruit = mongoose.model('Fruit', fruitSchema);

  // Step 3: Create a new document
  const apple = new Fruit({ name: 'apple' });

  // Step 4: Display it
  console.log(apple.name); // 'apple'
});
