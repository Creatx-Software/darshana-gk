// PM2 config for the darshana apps on the Plesk server.
// Both run on Plesk's Node 24, not the system Node (20, end of life).
// PATH puts Node 24 first so `next` / `strapi` (#!/usr/bin/env node) use it too.
//
// Interpreter changes are not picked up by `pm2 restart`, so deploys do:
//   pm2 delete <name>; pm2 start ecosystem.config.js --only <name>; pm2 save
const NODE24 = '/opt/plesk/node/24/bin';
const ROOT = '/var/www/vhosts/darshanagalketayam.lk/repo';

const env = {
  PATH: `${NODE24}:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin`,
};

module.exports = {
  apps: [
    {
      name: 'darshana-frontend',
      cwd: `${ROOT}/darshana-nextjs`,
      script: `${NODE24}/npm`,
      args: 'start',
      interpreter: `${NODE24}/node`,
      env,
    },
    {
      name: 'darshana-backend',
      cwd: `${ROOT}/darshana-backend`,
      script: `${NODE24}/npm`,
      args: 'start',
      interpreter: `${NODE24}/node`,
      env,
    },
  ],
};
