const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

async function migrate() {
  if (!MONGODB_URI) {
    console.error('MONGODB_URI is missing');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;
    const collection = db.collection('siteconfigs');

    const defaultBootLines = [
        "vyp-terminal — version 2.0.0 (arm64) · AI-powered",
        "──────────────────────────────────────────────────",
        "  Welcome to Vivek's Portfolio",
        "  Use /command to navigate  |  Ask me anything about Vivek",
        "  Type /help to see all commands.",
        "──────────────────────────────────────────────────"
    ];

    const defaultWelcome = [
        "[VYP]",
        "  Hi! I'm Vivek's AI Assistant.",
        "  I can answer any questions about his experience, projects, or skills.",
        "  Click a suggestion below or type a question!"
    ];

    const result = await collection.updateOne(
      {}, // matches the singleton document
      {
        $set: {
          terminalBootLines: defaultBootLines,
          terminalWelcomeMessage: defaultWelcome
        }
      }
    );

    console.log(`Matched ${result.matchedCount} document(s) and modified ${result.modifiedCount} document(s).`);
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  }
}

migrate();
