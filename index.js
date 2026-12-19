const mineflayer = require('mineflayer');
const { pathfinder } = require('mineflayer-pathfinder');
const pvp = require('mineflayer-pvp').plugin;

const bot = mineflayer.createBot({
  host: 'loueyxd.aternos.me',
  username: 'cozy'
});

bot.loadPlugin(pathfinder);
bot.loadPlugin(pvp);

bot.on('spawn', () => console.log('دخل البوت cozy إلى السيرفر بنجاح!'));
bot.on('chat', (username, message) => {
  if (username === bot.username) return;
  if (message === 'fight') {
    const player = bot.players[username];
    if (player && player.entity) bot.pvp.attack(player.entity);
  }
  if (message === 'stop') bot.pvp.stop();
});
bot.on('kicked', reason => console.log('تم طرد البوت:', reason));
bot.on('error', err => console.log('خطأ:', err));
