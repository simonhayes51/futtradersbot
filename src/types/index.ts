import { CommandInteraction, SlashCommandBuilder } from 'discord.js';

export interface Command {
  data: SlashCommandBuilder;
  execute: (interaction: CommandInteraction) => Promise<void>;
}

export interface Player {
  id: number;
  name: string;
  rating: number;
  position: string;
  nation: string;
  league: string;
  club: string;
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
  price?: number;
  rarity: 'common' | 'rare' | 'totw' | 'icon' | 'hero';
}

export interface Squad {
  formation: string;
  players: (Player | null)[];
  chemistry: number;
}

export interface SBC {
  name: string;
  requirements: {
    minRating: number;
    minChemistry: number;
    maxPlayers?: number;
    leagues?: string[];
    nations?: string[];
  };
}

export interface PackResult {
  players: Player[];
  totalValue: number;
  bestPlayer: Player;
}
