// Import mongoose
const mongoose = require('mongoose');

// Configure mongoose
mongoose.set("strictQuery", true);
mongoose.connect('mongodb://localhost:27017/test');

// Handle connection events
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
  console.log("We're connected!");

  // Step 1: Create a schema
  const kittySchema = new mongoose.Schema({
    name: String
  });

  // Step 2: Add a method to the schema
  kittySchema.methods.speak = function () {
    const greeting = this.name
      ? "Meow name is " + this.name
      : "I don't have a name";
    console.log(greeting);
  };

  // Step 3: Create a model using the schema
  const Kitten = mongoose.model('Kitten', kittySchema);

  // Step 4: Create a document
  const fluffy = new Kitten({ name: 'fluffy' });

  // Step 5: Call the method
  fluffy.speak(); // Output: "Meow name is fluffy"
});
