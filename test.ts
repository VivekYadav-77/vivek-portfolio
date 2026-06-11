import mongoose from 'mongoose';
import SiteConfig from './src/lib/db/models/SiteConfig';

mongoose.connect('mongodb://localhost:27017/portfolio').then(async () => {
  try {
    const doc = await SiteConfig.findOneAndUpdate(
      {},
      { $set: { showExperience: false } },
      { returnDocument: 'after', runValidators: true }
    );
    console.log('Success:', !!doc);
  } catch(e: any) {
    console.log('Error Message:', e.message);
    if (e.errors) {
      console.log('Errors:', JSON.stringify(e.errors, null, 2));
    }
  }
  process.exit(0);
});
