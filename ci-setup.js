// CI-only script: GitHub secret (HT_CONFIG) se cloud setup payload bana kar
// bani hui app ke andar lagata hai. Config repo mein kahin save NAHI hoti —
// sirf EXE/APK ke andar jati hai, taake nayi device par pehli dafa khud hi
// cloud connect ho kar data aa jaye aur haath se setup na karna pade.
const fs = require('fs');
const cfg = process.env.HT_CONFIG;
if (!cfg) {
  console.log('HT_CONFIG secret nahi mila — app baghair setup payload ke bane gi.');
  process.exit(0);
}
const payload = Buffer.from(JSON.stringify({ c: cfg, p: 'hussain-traders' }), 'utf8').toString('base64');

// Windows (Electron): main.cjs ke placeholder ki jagah payload
let m = fs.readFileSync('electron/main.cjs', 'utf8');
if (!m.includes('__HT_SETUP__')) { console.error('main.cjs mein __HT_SETUP__ placeholder nahi mila'); process.exit(1); }
m = m.replace('__HT_SETUP__', payload);
fs.writeFileSync('electron/main.cjs', m);

// Android (Capacitor): start URL ke sath setup hash
const cc = JSON.parse(fs.readFileSync('capacitor.config.json', 'utf8'));
cc.server.url = cc.server.url + '#setup=' + payload;
fs.writeFileSync('capacitor.config.json', JSON.stringify(cc, null, 2));

console.log('Setup payload app mein lag gaya.');
