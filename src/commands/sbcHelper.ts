import { SlashCommandBuilder, EmbedBuilder, CommandInteraction } from 'discord.js';
import { PlayerDatabase } from '../services/playerData';
import { Command } from '../types';

const SBC_CHALLENGES = [
  {
    name: 'League Foundation',
    minRating: 78,
    minChemistry: 60,
    maxCost: 15000,
    requirements: 'Players from same league',
    reward: 'Premium Gold Pack'
  },
  {
    name: 'Nation Pride',
    minRating: 80,
    minChemistry: 70,
    maxCost: 25000,
    requirements: 'Players from same nation',
    reward: 'Rare Players Pack'
  },
  {
    name: 'Rising Talent',
    minRating: 82,
    minChemistry: 75,
    maxCost: 35000,
    requirements: 'Max 3 players from same club',
    reward: 'Premium Mixed Players Pack'
  },
  {
    name: 'Icon Legacy',
    minRating: 85,
    minChemistry: 85,
    maxCost: 120000,
    requirements: 'Min 2 leagues, 85+ rating',
    reward: 'Icon Pack (Base)'
  },
  {
    name: 'Elite Squad',
    minRating: 87,
    minChemistry: 90,
    maxCost: 250000,
    requirements: 'Min 1 TOTW, 87+ rating',
    reward: 'Ultimate Pack'
  }
];

function getSolutionSuggestions(challenge: typeof SBC_CHALLENGES[0]): string[] {
  const suggestions = [
    `Use players rated ${challenge.minRating}-${challenge.minRating + 2} to minimize cost`,
    'Check loyalty bonus for +1 chemistry per player',
    'Position change cards can help perfect chemistry',
    'Compare prices before buying - bid instead of BIN',
    `Budget: ~${(challenge.maxCost / 1000).toFixed(0)}K coins`
  ];

  return suggestions;
}

export const sbcHelperCommand: Command = {
  data: new SlashCommandBuilder()
    .setName('sbc')
    .setDescription('Get help with Squad Building Challenges')
    .addStringOption(option =>
      option.setName('challenge')
        .setDescription('Select an SBC challenge')
        .setRequired(true)
        .addChoices(
          ...SBC_CHALLENGES.map((sbc, idx) => ({
            name: `${sbc.name} (${sbc.minRating}+ Rating)`,
            value: idx.toString()
          }))
        )
    ),

  async execute(interaction: CommandInteraction) {
    const challengeIdx = parseInt(interaction.options.get('challenge')?.value as string);
    const challenge = SBC_CHALLENGES[challengeIdx];

    const suggestions = getSolutionSuggestions(challenge);

    // Find suitable players for this SBC
    const suitablePlayers = PlayerDatabase.getPlayersByRating(challenge.minRating, challenge.minRating + 3)
      .filter(p => p.price && p.price <= challenge.maxCost / 8) // Assuming 11 players
      .sort((a, b) => (a.price || 0) - (b.price || 0))
      .slice(0, 5)
      .map(p => `• **${p.name}** (${p.rating}) - ${p.price ? `${(p.price / 1000).toFixed(1)}K` : 'N/A'}`)
      .join('\n');

    const embed = new EmbedBuilder()
      .setColor(0x8B4513)
      .setTitle(`🏆 SBC Helper: ${challenge.name}`)
      .setDescription('Squad Building Challenge solution guide')
      .addFields(
        {
          name: '📋 Requirements',
          value: `• Min Rating: **${challenge.minRating}**\n• Min Chemistry: **${challenge.minChemistry}**\n• ${challenge.requirements}`,
          inline: false
        },
        {
          name: '💰 Max Budget',
          value: `${(challenge.maxCost / 1000).toFixed(0)}K coins`,
          inline: true
        },
        {
          name: '🎁 Reward',
          value: challenge.reward,
          inline: true
        },
        {
          name: '💡 Solution Tips',
          value: suggestions.join('\n'),
          inline: false
        },
        {
          name: '👥 Budget Player Suggestions',
          value: suitablePlayers || 'Use FUTBIN or FUTWIZ for detailed solutions',
          inline: false
        },
        {
          name: '🔍 How to Complete',
          value: '1. Build squad in concept mode first\n2. Calculate exact chemistry needed\n3. Buy players during off-peak hours\n4. Submit when ready - double check first!',
          inline: false
        }
      )
      .setTimestamp()
      .setFooter({ text: 'Good luck with your SBC!' });

    await interaction.reply({ embeds: [embed] });
  }
};
