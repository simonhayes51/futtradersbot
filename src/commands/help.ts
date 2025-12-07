import { SlashCommandBuilder, EmbedBuilder, CommandInteraction } from 'discord.js';
import { Command } from '../types';

export const helpCommand: Command = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('View all available bot commands'),

  async execute(interaction: CommandInteraction) {
    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('⚽ FC26 Ultimate Team Bot - Commands')
      .setDescription('Your ultimate companion for FC26 Ultimate Team!')
      .addFields(
        {
          name: '🔍 /player <name>',
          value: 'Search for a player and view their detailed stats, rating, position, and current market price.',
          inline: false
        },
        {
          name: '⚔️ /compare <player1> <player2>',
          value: 'Compare two players side-by-side with detailed stat breakdowns to decide who fits your squad better.',
          inline: false
        },
        {
          name: '📦 /pack <type>',
          value: 'Simulate opening packs! Choose from Bronze, Silver, Gold, Premium, or Jumbo packs and see what you get.',
          inline: false
        },
        {
          name: '💰 /market <player>',
          value: 'Check real-time market prices, 24h trends, price predictions, and trading tips for any player.',
          inline: false
        },
        {
          name: '⚽ /squad <formation> [playstyle]',
          value: 'Get squad building tips, formation analysis, chemistry guidance, and player position recommendations.',
          inline: false
        },
        {
          name: '🏆 /sbc <challenge>',
          value: 'Get help completing Squad Building Challenges with solutions, budget player suggestions, and chemistry tips.',
          inline: false
        },
        {
          name: '❓ /help',
          value: 'Display this help message with all available commands.',
          inline: false
        }
      )
      .addFields(
        {
          name: '📚 Features Overview',
          value: '• **Player Database:** Search 25+ top players\n• **Market Simulator:** Track prices and trends\n• **Pack Opening:** Simulate all pack types\n• **Squad Building:** Formation and chemistry help\n• **SBC Solver:** Complete challenges efficiently\n• **Player Comparison:** Make informed decisions',
          inline: false
        },
        {
          name: '💡 Pro Tips',
          value: '• Use `/market` before buying expensive players\n• Check `/squad` for chemistry optimization\n• Open packs with `/pack` for fun (no real coins!)\n• Compare players with `/compare` before choosing\n• Get SBC help with `/sbc` to save coins',
          inline: false
        }
      )
      .setTimestamp()
      .setFooter({ text: 'FC26 Ultimate Team Bot | Made for FUT Traders' });

    await interaction.reply({ embeds: [embed] });
  }
};
