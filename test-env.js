const { loadEnvConfig } = require('@next/env');
const projectDir = process.cwd();
loadEnvConfig(projectDir);
console.log('Parsed ADMIN_PASSWORD_HASH:', process.env.ADMIN_PASSWORD_HASH);
