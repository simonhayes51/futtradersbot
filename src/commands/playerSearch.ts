import { SlashCommandBuilder, EmbedBuilder, CommandInteraction } from 'discord.js';
import { PlayerDatabase } from '../services/playerData';
import { Command } from '../types';

const getRarityColor = (rarity: string): number => {
  switch (rarity) {
    case 'icon': return 0xFFD700; // Gold
    case 'hero': return 0xFF6B35; // Orange
    case 'totw': return 0x000000; // Black
    case 'rare': return 0x00A8E8; // Blue
    default: return 0x808080; // Gray
  }
};

const getRarityEmoji = (rarity: string): string => {
  switch (rarity) {
    case 'icon': return '👑';
    case 'hero': return '🦸';
    case 'totw': return '⭐';
    case 'rare': return '💎';
    default: return '⚽';
  }
};

export const playerSearchCommand: Command = {
  data: new SlashCommandBuilder()
    .setName('player')
    .setDescription('Search for a player and view their stats')
    .addStringOption(option =>
      option.setName('name')
        .setDescription('Player name to search for')
        .setRequired(true)
    ),

  async execute(interaction: CommandInteraction) {
    const query = interaction.options.get('name')?.value as string;
    const results = PlayerDatabase.searchPlayers(query);

    if (results.length === 0) {
      await interaction.reply({
        content: `❌ No players found matching "${query}"`,
        ephemeral: true
      });
      return;
    }

    const player = results[0];
    const priceFormatted = player.price ? `${(player.price / 1000).toFixed(0)}K` : 'N/A';

    const embed = new EmbedBuilder()
      .setColor(getRarityColor(player.rarity))
      .setTitle(`${getRarityEmoji(player.rarity)} ${player.name}`)
      .setDescription(`**${player.position}** | Overall: **${player.rating}**`)
      .addFields(
        { name: '🏃 Pace', value: `${player.pace}`, inline: true },
        { name: '⚽ Shooting', value: `${player.shooting}`, inline: true },
        { name: '🎯 Passing', value: `${player.passing}`, inline: true },
        { name: '🎨 Dribbling', value: `${player.dribbling}`, inline: true },
        { name: '🛡️ Defending', value: `${player.defending}`, inline: true },
        { name: '💪 Physical', value: `${player.physical}`, inline: true },
        { name: '🌍 Nation', value: player.nation, inline: true },
        { name: '🏆 League', value: player.league, inline: true },
        { name: '⚪ Club', value: player.club, inline: true },
        { name: '💰 Price', value: priceFormatted, inline: true },
        { name: '✨ Rarity', value: player.rarity.toUpperCase(), inline: true },
      )
      .setTimestamp()
      .setFooter({ text: `Player ID: ${player.id}` });

    if (results.length > 1) {
      const otherResults = results.slice(1, 4)
        .map(p => `${p.name} (${p.rating} ${p.position})`)
        .join('\n');

      embed.addFields({
        name: '📋 Other Results',
        value: otherResults
      });
    }

    await interaction.reply({ embeds: [embed] });
  }
};
