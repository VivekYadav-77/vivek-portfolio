const mongoose = require('mongoose');
const SiteConfig = require('./src/lib/db/models/SiteConfig').default;

mongoose.connect('mongodb://localhost:27017/portfolio').then(async () => {
  try {
    const doc = await SiteConfig.findOneAndUpdate(
      {},
      { $set: { showExperience: false } },
      { returnDocument: 'after', runValidators: true }
    );
    console.log('Success:', !!doc);
  } catch(e) {
    console.log('Error:', e.message);
    if (e.errors) {
      console.log(JSON.stringify(e.errors, null, 2));
    }
  }
  process.exit(0);
});
