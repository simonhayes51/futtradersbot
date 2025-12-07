import { SlashCommandBuilder, EmbedBuilder, CommandInteraction } from 'discord.js';
import { Command } from '../types';

const FORMATIONS = {
  '4-3-3': ['GK', 'LB', 'CB', 'CB', 'RB', 'CM', 'CM', 'CM', 'LW', 'ST', 'RW'],
  '4-4-2': ['GK', 'LB', 'CB', 'CB', 'RB', 'LM', 'CM', 'CM', 'RM', 'ST', 'ST'],
  '4-2-3-1': ['GK', 'LB', 'CB', 'CB', 'RB', 'CDM', 'CDM', 'CAM', 'CAM', 'CAM', 'ST'],
  '3-5-2': ['GK', 'CB', 'CB', 'CB', 'LM', 'CDM', 'CM', 'CDM', 'RM', 'ST', 'ST'],
  '4-1-2-1-2': ['GK', 'LB', 'CB', 'CB', 'RB', 'CDM', 'CM', 'CM', 'CAM', 'ST', 'ST']
};

function calculateChemistry(formation: string): number {
  // Simplified chemistry calculation
  // In a real bot, this would consider player links, positions, etc.
  const baseChemistry = 50;
  const formationBonus = Math.floor(Math.random() * 30) + 20;
  return Math.min(100, baseChemistry + formationBonus);
}

export const squadBuilderCommand: Command = {
  data: new SlashCommandBuilder()
    .setName('squad')
    .setDescription('Get squad building tips and formation suggestions')
    .addStringOption(option =>
      option.setName('formation')
        .setDescription('Choose a formation')
        .setRequired(true)
        .addChoices(
          { name: '4-3-3 Attack', value: '4-3-3' },
          { name: '4-4-2', value: '4-4-2' },
          { name: '4-2-3-1', value: '4-2-3-1' },
          { name: '3-5-2', value: '3-5-2' },
          { name: '4-1-2-1-2 Narrow', value: '4-1-2-1-2' }
        )
    )
    .addStringOption(option =>
      option.setName('playstyle')
        .setDescription('Preferred playstyle')
        .setRequired(false)
        .addChoices(
          { name: 'Pace Abuse', value: 'pace' },
          { name: 'Possession', value: 'possession' },
          { name: 'Counter Attack', value: 'counter' },
          { name: 'Long Ball', value: 'longball' }
        )
    ),

  async execute(interaction: CommandInteraction) {
    const formation = interaction.options.get('formation')?.value as string;
    const playstyle = interaction.options.get('playstyle')?.value as string || 'balanced';

    const positions = FORMATIONS[formation as keyof typeof FORMATIONS];
    const chemistry = calculateChemistry(formation);

    // Formation analysis
    const formationAnalysis: Record<string, string> = {
      '4-3-3': '⚡ **Strengths:** Wide attacking play, wingers can exploit space\n💡 **Tips:** Use fast wingers and a strong striker. CM should have good passing.',
      '4-4-2': '⚖️ **Strengths:** Balanced, solid in midfield and defense\n💡 **Tips:** Pair strikers with different attributes. Use box-to-box midfielders.',
      '4-2-3-1': '🎯 **Strengths:** Excellent for possession and CAM playmakers\n💡 **Tips:** Use creative CAMs and defensive CDMs. Control the midfield.',
      '3-5-2': '🔥 **Strengths:** Dominates midfield, strong wing play\n💡 **Tips:** Use fast wing-backs and strong CBs. Midfield must be elite.',
      '4-1-2-1-2': '⚔️ **Strengths:** Narrow, great for quick passing\n💡 **Tips:** Use agile strikers. CDM is crucial. Perfect for tiki-taka.'
    };

    // Playstyle recommendations
    const playstyleRec: Record<string, string> = {
      pace: '🏃 Focus on players with 85+ pace in attacking positions. Use counter-attack tactics.',
      possession: '🎨 Prioritize high passing and dribbling. Use patient build-up play.',
      counter: '⚡ Fast attackers, defensive midfield. Absorb pressure and break quickly.',
      longball: '🚀 Target man striker (80+ physical), fast wingers. Play direct.',
      balanced: '⚖️ Mix of attributes. Flexible approach to different opponents.'
    };

    const embed = new EmbedBuilder()
      .setColor(0x1DB954)
      .setTitle(`⚽ Squad Builder: ${formation}`)
      .setDescription('Formation guide and chemistry tips')
      .addFields(
        { name: '📋 Positions', value: positions.join(' - '), inline: false },
        { name: '🔗 Estimated Chemistry', value: `${chemistry}/100 ⭐`, inline: true },
        { name: '👥 Players Needed', value: `${positions.length}`, inline: true },
        { name: '📊 Formation Analysis', value: formationAnalysis[formation], inline: false },
        { name: '🎮 Playstyle Tips', value: playstyleRec[playstyle], inline: false },
        {
          name: '💡 Chemistry Tips',
          value: '• Link players from same league/nation\n• Use Icons for easy links\n• Position modifiers for chemistry boost\n• Manager league/nation provides +1 chemistry',
          inline: false
        }
      )
      .setTimestamp()
      .setFooter({ text: 'Build your ultimate team!' });

    await interaction.reply({ embeds: [embed] });
  }
};
