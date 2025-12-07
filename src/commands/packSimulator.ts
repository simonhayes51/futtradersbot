import { SlashCommandBuilder, EmbedBuilder, CommandInteraction } from 'discord.js';
import { PlayerDatabase } from '../services/playerData';
import { Command, PackResult } from '../types';

const PACK_TYPES = {
  bronze: { minRating: 48, maxRating: 64, count: 12, cost: 400 },
  silver: { minRating: 65, maxRating: 74, count: 12, cost: 2500 },
  gold: { minRating: 75, maxRating: 99, count: 12, cost: 5000 },
  premium: { minRating: 75, maxRating: 99, count: 12, cost: 7500 },
  jumbo: { minRating: 75, maxRating: 99, count: 24, cost: 15000 }
};

function simulatePack(packType: keyof typeof PACK_TYPES): PackResult {
  const config = PACK_TYPES[packType];
  const players = [];

  for (let i = 0; i < config.count; i++) {
    // Higher chance for lower ratings
    const randomFactor = Math.random();
    let rating: number;

    if (packType === 'premium' || packType === 'jumbo') {
      // Better odds for premium packs
      if (randomFactor > 0.95) {
        rating = Math.floor(Math.random() * 5) + 87; // 87-91
      } else if (randomFactor > 0.80) {
        rating = Math.floor(Math.random() * 5) + 82; // 82-86
      } else {
        rating = Math.floor(Math.random() * 7) + 75; // 75-81
      }
    } else {
      rating = Math.floor(Math.random() * (config.maxRating - config.minRating + 1)) + config.minRating;
    }

    const playersInRange = PlayerDatabase.getPlayersByRating(rating, rating);

    if (playersInRange.length > 0) {
      const randomPlayer = playersInRange[Math.floor(Math.random() * playersInRange.length)];
      players.push(randomPlayer);
    } else {
      // Fallback to any player in range if specific rating not found
      const allPlayersInRange = PlayerDatabase.getPlayersByRating(config.minRating, config.maxRating);
      if (allPlayersInRange.length > 0) {
        players.push(allPlayersInRange[Math.floor(Math.random() * allPlayersInRange.length)]);
      }
    }
  }

  const totalValue = players.reduce((sum, p) => sum + (p.price || 0), 0);
  const bestPlayer = players.reduce((best, current) =>
    current.rating > best.rating ? current : best
  );

  return { players, totalValue, bestPlayer };
}

export const packSimulatorCommand: Command = {
  data: new SlashCommandBuilder()
    .setName('pack')
    .setDescription('Simulate opening a pack!')
    .addStringOption(option =>
      option.setName('type')
        .setDescription('Pack type')
        .setRequired(true)
        .addChoices(
          { name: 'Bronze Pack (400 coins)', value: 'bronze' },
          { name: 'Silver Pack (2.5K coins)', value: 'silver' },
          { name: 'Gold Pack (5K coins)', value: 'gold' },
          { name: 'Premium Gold Pack (7.5K coins)', value: 'premium' },
          { name: 'Jumbo Premium Gold Pack (15K coins)', value: 'jumbo' }
        )
    ),

  async execute(interaction: CommandInteraction) {
    const packType = interaction.options.get('type')?.value as keyof typeof PACK_TYPES;
    const result = simulatePack(packType);

    const topPlayers = result.players
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5)
      .map((p, i) => `${i + 1}. **${p.name}** (${p.rating} ${p.position}) - ${p.price ? `${(p.price / 1000).toFixed(1)}K` : 'N/A'}`)
      .join('\n');

    const profit = result.totalValue - PACK_TYPES[packType].cost;
    const profitEmoji = profit > 0 ? '📈' : '📉';

    const embed = new EmbedBuilder()
      .setColor(profit > 0 ? 0x00FF00 : 0xFF0000)
      .setTitle(`📦 ${packType.charAt(0).toUpperCase() + packType.slice(1)} Pack Opening`)
      .setDescription(`You opened a **${packType}** pack!`)
      .addFields(
        { name: '🌟 Best Player', value: `**${result.bestPlayer.name}** (${result.bestPlayer.rating} OVR)`, inline: false },
        { name: '🏆 Top 5 Players', value: topPlayers, inline: false },
        { name: '💰 Total Value', value: `${(result.totalValue / 1000).toFixed(1)}K coins`, inline: true },
        { name: '💵 Pack Cost', value: `${(PACK_TYPES[packType].cost / 1000).toFixed(1)}K coins`, inline: true },
        { name: `${profitEmoji} Profit/Loss`, value: `${profit > 0 ? '+' : ''}${(profit / 1000).toFixed(1)}K coins`, inline: true }
      )
      .setTimestamp()
      .setFooter({ text: `${result.players.length} players packed` });

    await interaction.reply({ embeds: [embed] });
  }
};
