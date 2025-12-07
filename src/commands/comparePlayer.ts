import { SlashCommandBuilder, EmbedBuilder, CommandInteraction } from 'discord.js';
import { PlayerDatabase } from '../services/playerData';
import { Command, Player } from '../types';

function compareStats(player1: Player, player2: Player): string {
  const stats = ['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'];
  const emojis = ['🏃', '⚽', '🎯', '🎨', '🛡️', '💪'];

  return stats.map((stat, idx) => {
    const val1 = player1[stat as keyof Player] as number;
    const val2 = player2[stat as keyof Player] as number;

    let comparison = '';
    if (val1 > val2) {
      comparison = `**${val1}** vs ${val2} ✅`;
    } else if (val2 > val1) {
      comparison = `${val1} vs **${val2}** ✅`;
    } else {
      comparison = `${val1} vs ${val2} ⚖️`;
    }

    return `${emojis[idx]} ${stat.charAt(0).toUpperCase() + stat.slice(1)}: ${comparison}`;
  }).join('\n');
}

function getWinner(player1: Player, player2: Player): string {
  const stats = ['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'];
  let score1 = 0;
  let score2 = 0;

  stats.forEach(stat => {
    const val1 = player1[stat as keyof Player] as number;
    const val2 = player2[stat as keyof Player] as number;

    if (val1 > val2) score1++;
    else if (val2 > val1) score2++;
  });

  // Add rating to consideration
  score1 += player1.rating > player2.rating ? 2 : 0;
  score2 += player2.rating > player1.rating ? 2 : 0;

  if (score1 > score2) return player1.name;
  if (score2 > score1) return player2.name;
  return 'Tie';
}

export const comparePlayerCommand: Command = {
  data: new SlashCommandBuilder()
    .setName('compare')
    .setDescription('Compare two players side by side')
    .addStringOption(option =>
      option.setName('player1')
        .setDescription('First player name')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('player2')
        .setDescription('Second player name')
        .setRequired(true)
    ),

  async execute(interaction: CommandInteraction) {
    const query1 = interaction.options.get('player1')?.value as string;
    const query2 = interaction.options.get('player2')?.value as string;

    const results1 = PlayerDatabase.searchPlayers(query1);
    const results2 = PlayerDatabase.searchPlayers(query2);

    if (results1.length === 0) {
      await interaction.reply({
        content: `❌ No players found matching "${query1}"`,
        ephemeral: true
      });
      return;
    }

    if (results2.length === 0) {
      await interaction.reply({
        content: `❌ No players found matching "${query2}"`,
        ephemeral: true
      });
      return;
    }

    const player1 = results1[0];
    const player2 = results2[0];

    const statsComparison = compareStats(player1, player2);
    const winner = getWinner(player1, player2);

    const price1 = player1.price ? `${(player1.price / 1000).toFixed(1)}K` : 'N/A';
    const price2 = player2.price ? `${(player2.price / 1000).toFixed(1)}K` : 'N/A';

    const embed = new EmbedBuilder()
      .setColor(0xFF6B35)
      .setTitle('⚔️ Player Comparison')
      .setDescription(`Comparing **${player1.name}** vs **${player2.name}**`)
      .addFields(
        {
          name: '📊 Overall Rating',
          value: `**${player1.name}**: ${player1.rating} OVR (${player1.position})\n**${player2.name}**: ${player2.rating} OVR (${player2.position})`,
          inline: false
        },
        {
          name: '⚡ Stat Comparison',
          value: statsComparison,
          inline: false
        },
        {
          name: '💰 Market Value',
          value: `**${player1.name}**: ${price1}\n**${player2.name}**: ${price2}`,
          inline: true
        },
        {
          name: '🌍 Background',
          value: `**${player1.name}**: ${player1.nation} | ${player1.league}\n**${player2.name}**: ${player2.nation} | ${player2.league}`,
          inline: true
        },
        {
          name: '🏆 Verdict',
          value: winner === 'Tie'
            ? '⚖️ **Even match!** Both players are comparable'
            : `👑 **${winner}** edges this comparison!`,
          inline: false
        },
        {
          name: '💡 Best For',
          value: `**${player1.name}**: ${getBestFor(player1)}\n**${player2.name}**: ${getBestFor(player2)}`,
          inline: false
        }
      )
      .setTimestamp()
      .setFooter({ text: 'Player comparison tool' });

    await interaction.reply({ embeds: [embed] });
  }
};

function getBestFor(player: Player): string {
  const stats = [
    { name: 'pace', value: player.pace },
    { name: 'shooting', value: player.shooting },
    { name: 'passing', value: player.passing },
    { name: 'dribbling', value: player.dribbling },
    { name: 'defending', value: player.defending },
    { name: 'physical', value: player.physical }
  ];

  const topStat = stats.reduce((max, stat) => stat.value > max.value ? stat : max);

  const recommendations: Record<string, string> = {
    pace: 'Counter-attacks, Wing play',
    shooting: 'Finishing, Long shots',
    passing: 'Playmaking, Build-up',
    dribbling: 'Skill moves, Tight spaces',
    defending: 'Tackling, Interceptions',
    physical: 'Strength, Aerial duels'
  };

  return recommendations[topStat.name] || 'All-around play';
}
