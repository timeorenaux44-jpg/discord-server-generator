
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', async () => {
  console.log('Bot connecté !');

  const channel = await client.channels.fetch('ID_DU_SALON');

  if (!channel || !channel.isTextBased()) return;

  setInterval(async () => {
    await channel.send('```ansi\n\u001b[0;31mRAID\u001b[0m\n```');
  }, 100);
});

client.login(process.env.DISCORD_TOKEN);
