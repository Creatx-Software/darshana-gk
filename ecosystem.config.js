// PM2 config for the darshana apps on the Plesk server.
//
// - Both run on Plesk's Node 24, not the system Node (20, end of life).
//   PATH puts Node 24 first so `next` / `strapi` (#!/usr/bin/env node) use it.
// - Both run as the site's own Plesk user, not root. Code stays root-owned and
//   read-only to that user; only runtime-written paths are chowned to it
//   (see the deploy workflows): darshana-nextjs/.next,
//   darshana-backend/public/uploads, darshana-backend/.env and
//   darshana-backend/.strapi-updater.json.
//
// Interpreter/user changes are not picked up by `pm2 restart`, so deploys do:
//   pm2 delete <name>; pm2 start ecosystem.config.js --only <name>; pm2 save
const { execFileSync } = require('child_process');

const NODE24 = '/opt/plesk/node/24/bin';
const SITE = '/var/www/vhosts/darshanagalketayam.lk';
const ROOT = `${SITE}/repo`;
const USER = 'darshanagalketayam';
const GROUP = 'psacln';

// child_process needs numeric ids
const id = (flag, name) => Number(execFileSync('id', [flag, name]).toString().trim());
const uid = id('-u', USER);
const gid = Number(execFileSync('getent', ['group', GROUP]).toString().split(':')[2]);

const env = {
  HOME: SITE,
  USER,
  PATH: `${NODE24}:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin`,
};

const app = (name, dir) => ({
  name,
  cwd: `${ROOT}/${dir}`,
  script: `${NODE24}/npm`,
  args: 'start',
  interpreter: `${NODE24}/node`,
  uid,
  gid,
  env,
});

module.exports = {
  apps: [
    app('darshana-frontend', 'darshana-nextjs'),
    app('darshana-backend', 'darshana-backend'),
  ],
};
