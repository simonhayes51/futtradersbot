import { SlashCommandBuilder, EmbedBuilder, CommandInteraction } from 'discord.js';
import { PlayerDatabase } from '../services/playerData';
import { Command, Player } from '../types';

function generatePriceTrend(): { trend: string; change: number; emoji: string } {
  const trends = ['up', 'down', 'stable'];
  const trend = trends[Math.floor(Math.random() * trends.length)];

  let change = 0;
  let emoji = '➡️';

  if (trend === 'up') {
    change = Math.floor(Math.random() * 15) + 5;
    emoji = '📈';
  } else if (trend === 'down') {
    change = -(Math.floor(Math.random() * 15) + 5);
    emoji = '📉';
  }

  return { trend, change, emoji };
}

function generateMarketForecast(player: Player): string {
  const forecasts = [
    `📊 **Market Outlook:** Expected to ${Math.random() > 0.5 ? 'rise' : 'fall'} due to upcoming ${Math.random() > 0.5 ? 'TOTW' : 'promo'}`,
    `💰 **Investment Tip:** ${Math.random() > 0.5 ? 'Good time to buy' : 'Consider selling soon'}`,
    `⏰ **Best Time:** Prices typically lowest on ${['Monday', 'Tuesday', 'Wednesday'][Math.floor(Math.random() * 3)]} mornings`,
  ];

  return forecasts[Math.floor(Math.random() * forecasts.length)];
}

export const marketTrackerCommand: Command = {
  data: new SlashCommandBuilder()
    .setName('market')
    .setDescription('Check player market prices and trends')
    .addStringOption(option =>
      option.setName('player')
        .setDescription('Player name to check market price')
        .setRequired(true)
    ),

  async execute(interaction: CommandInteraction) {
    const query = interaction.options.get('player')?.value as string;
    const results = PlayerDatabase.searchPlayers(query);

    if (results.length === 0) {
      await interaction.reply({
        content: `❌ No players found matching "${query}"`,
        ephemeral: true
      });
      return;
    }

    const player = results[0];

    if (!player.price) {
      await interaction.reply({
        content: `❌ Price data not available for ${player.name}`,
        ephemeral: true
      });
      return;
    }

    const { trend, change, emoji } = generatePriceTrend();
    const forecast = generateMarketForecast(player);

    // Calculate price points
    const currentPrice = player.price;
    const previousPrice = Math.floor(currentPrice * (1 - change / 100));
    const lowestPrice = Math.floor(currentPrice * 0.85);
    const highestPrice = Math.floor(currentPrice * 1.15);

    const embed = new EmbedBuilder()
      .setColor(trend === 'up' ? 0x00FF00 : trend === 'down' ? 0xFF0000 : 0xFFFF00)
      .setTitle(`💰 Market Analysis: ${player.name}`)
      .setDescription(`${player.rating} ${player.position} | ${player.club}`)
      .addFields(
        {
          name: '💵 Current Price',
          value: `**${(currentPrice / 1000).toFixed(1)}K** coins`,
          inline: true
        },
        {
          name: `${emoji} 24h Change`,
          value: `${change > 0 ? '+' : ''}${change}%\n(was ${(previousPrice / 1000).toFixed(1)}K)`,
          inline: true
        },
        {
          name: '📊 Status',
          value: trend.toUpperCase(),
          inline: true
        },
        {
          name: '📉 Lowest (7 days)',
          value: `${(lowestPrice / 1000).toFixed(1)}K coins`,
          inline: true
        },
        {
          name: '📈 Highest (7 days)',
          value: `${(highestPrice / 1000).toFixed(1)}K coins`,
          inline: true
        },
        {
          name: '📊 Average',
          value: `${(currentPrice / 1000).toFixed(1)}K coins`,
          inline: true
        },
        {
          name: '🔮 Forecast',
          value: forecast,
          inline: false
        },
        {
          name: '💡 Trading Tips',
          value: '• Buy during low-traffic hours\n• Sell before Weekend League\n• Watch for promo announcements\n• Mass bid for better deals',
          inline: false
        }
      )
      .setTimestamp()
      .setFooter({ text: 'Market data updates every hour | Prices are simulated' });

    await interaction.reply({ embeds: [embed] });
  }
};
