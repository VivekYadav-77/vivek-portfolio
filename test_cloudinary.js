// no dotenv
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const fs = require('fs');
fs.writeFileSync('test.pdf', 'dummy pdf content');

cloudinary.uploader.upload('test.pdf', {
  folder: 'portfolio/documents',
  resource_type: 'raw',
  public_id: 'test_raw_upload',
  format: 'pdf',
  overwrite: true
}).then(res => {
  console.log('UPLOAD RES:', res.public_id, res.url);
  return cloudinary.uploader.destroy(res.public_id, { resource_type: 'raw' }).then(delRes => {
    console.log('DELETE RES (using exact public_id):', delRes);
  });
}).catch(console.error);
