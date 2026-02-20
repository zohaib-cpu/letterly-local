require('dotenv').config();

console.log('Cron will be disabled:', process.env?.DISABLE_CRON === 'true');
console.log('App will be disabled:', process.env?.DISABLE_APP === 'true');

const apps = [];

if (process.env?.DISABLE_APP !== 'true') {
  apps.push({
    name: 'letterly-api',
    script: 'dist/src/main.js',
    instances: process.env.APP_INSTANCES || 1,
    exec_mode: 'cluster',
    autorestart: true,
    watch: false,
    max_memory_restart: process.env.APP_MAX_MEMORY_RESTART || '1500M',
    env: {
      ...process.env,
    },
  });
}

if (process.env?.DISABLE_CRON !== 'true') {
  apps.push({
    name: 'letterly-tasks',
    script: 'dist/src/scheduled-tasks.js',
    instances: 1,
    exec_mode: 'fork',
    autorestart: true,
    watch: false,
    max_memory_restart: '1000M',
    env: {
      ...process.env,
    },
  });
}

module.exports = {
  apps,
};
