import { Player } from '../types';

// Sample player database - in production, this would connect to a real API
export class PlayerDatabase {
  private static players: Player[] = [
    // Top Players
    { id: 1, name: 'Kylian Mbappé', rating: 91, position: 'ST', nation: 'France', league: 'La Liga', club: 'Real Madrid', pace: 97, shooting: 89, passing: 80, dribbling: 92, defending: 36, physical: 77, price: 850000, rarity: 'rare' },
    { id: 2, name: 'Erling Haaland', rating: 91, position: 'ST', nation: 'Norway', league: 'Premier League', club: 'Manchester City', pace: 89, shooting: 91, passing: 65, dribbling: 80, defending: 45, physical: 88, price: 780000, rarity: 'rare' },
    { id: 3, name: 'Vinícius Jr.', rating: 90, position: 'LW', nation: 'Brazil', league: 'La Liga', club: 'Real Madrid', pace: 95, shooting: 83, passing: 79, dribbling: 90, defending: 29, physical: 61, price: 650000, rarity: 'rare' },
    { id: 4, name: 'Jude Bellingham', rating: 90, position: 'CM', nation: 'England', league: 'La Liga', club: 'Real Madrid', pace: 74, shooting: 84, passing: 82, dribbling: 86, defending: 78, physical: 84, price: 550000, rarity: 'rare' },
    { id: 5, name: 'Rodri', rating: 91, position: 'CDM', nation: 'Spain', league: 'Premier League', club: 'Manchester City', pace: 61, shooting: 72, passing: 79, dribbling: 73, defending: 87, physical: 88, price: 480000, rarity: 'rare' },
    { id: 6, name: 'Kevin De Bruyne', rating: 91, position: 'CAM', nation: 'Belgium', league: 'Premier League', club: 'Manchester City', pace: 71, shooting: 86, passing: 93, dribbling: 87, defending: 61, physical: 77, price: 520000, rarity: 'rare' },
    { id: 7, name: 'Bukayo Saka', rating: 87, position: 'RW', nation: 'England', league: 'Premier League', club: 'Arsenal', pace: 87, shooting: 79, passing: 81, dribbling: 86, defending: 46, physical: 70, price: 280000, rarity: 'rare' },
    { id: 8, name: 'Mohamed Salah', rating: 89, position: 'RW', nation: 'Egypt', league: 'Premier League', club: 'Liverpool', pace: 90, shooting: 87, passing: 81, dribbling: 89, defending: 45, physical: 75, price: 380000, rarity: 'rare' },
    { id: 9, name: 'Virgil van Dijk', rating: 90, position: 'CB', nation: 'Netherlands', league: 'Premier League', club: 'Liverpool', pace: 75, shooting: 60, passing: 71, dribbling: 72, defending: 91, physical: 86, price: 420000, rarity: 'rare' },
    { id: 10, name: 'Alisson', rating: 89, position: 'GK', nation: 'Brazil', league: 'Premier League', club: 'Liverpool', pace: 51, shooting: 13, passing: 75, dribbling: 45, defending: 31, physical: 90, price: 180000, rarity: 'rare' },

    // Mid-tier players
    { id: 11, name: 'Bruno Fernandes', rating: 88, position: 'CAM', nation: 'Portugal', league: 'Premier League', club: 'Manchester United', pace: 73, shooting: 84, passing: 89, dribbling: 84, defending: 68, physical: 77, price: 220000, rarity: 'rare' },
    { id: 12, name: 'Son Heung-min', rating: 89, position: 'LW', nation: 'South Korea', league: 'Premier League', club: 'Tottenham', pace: 88, shooting: 87, passing: 82, dribbling: 87, defending: 42, physical: 69, price: 320000, rarity: 'rare' },
    { id: 13, name: 'Lautaro Martínez', rating: 88, position: 'ST', nation: 'Argentina', league: 'Serie A', club: 'Inter', pace: 83, shooting: 87, passing: 74, dribbling: 84, defending: 39, physical: 80, price: 250000, rarity: 'rare' },
    { id: 14, name: 'Pedri', rating: 87, position: 'CM', nation: 'Spain', league: 'La Liga', club: 'Barcelona', pace: 68, shooting: 70, passing: 86, dribbling: 88, defending: 62, physical: 61, price: 180000, rarity: 'rare' },
    { id: 15, name: 'Gavi', rating: 85, position: 'CM', nation: 'Spain', league: 'La Liga', club: 'Barcelona', pace: 73, shooting: 67, passing: 81, dribbling: 85, defending: 70, physical: 68, price: 120000, rarity: 'rare' },

    // Icons
    { id: 101, name: 'Pelé', rating: 95, position: 'CAM', nation: 'Brazil', league: 'Icons', club: 'Icon', pace: 95, shooting: 96, passing: 92, dribbling: 96, defending: 60, physical: 76, price: 5000000, rarity: 'icon' },
    { id: 102, name: 'Zinédine Zidane', rating: 94, position: 'CAM', nation: 'France', league: 'Icons', club: 'Icon', pace: 82, shooting: 88, passing: 93, dribbling: 95, defending: 69, physical: 82, price: 4200000, rarity: 'icon' },
    { id: 103, name: 'Ronaldo Nazário', rating: 94, position: 'ST', nation: 'Brazil', league: 'Icons', club: 'Icon', pace: 93, shooting: 94, passing: 82, dribbling: 92, defending: 34, physical: 82, price: 4500000, rarity: 'icon' },

    // Budget players
    { id: 201, name: 'Marcus Rashford', rating: 86, position: 'LW', nation: 'England', league: 'Premier League', club: 'Manchester United', pace: 93, shooting: 82, passing: 76, dribbling: 83, defending: 44, physical: 77, price: 95000, rarity: 'rare' },
    { id: 202, name: 'Gabriel Jesus', rating: 84, position: 'ST', nation: 'Brazil', league: 'Premier League', club: 'Arsenal', pace: 88, shooting: 81, passing: 78, dribbling: 84, defending: 38, physical: 73, price: 45000, rarity: 'rare' },
    { id: 203, name: 'Declan Rice', rating: 87, position: 'CDM', nation: 'England', league: 'Premier League', club: 'Arsenal', pace: 66, shooting: 69, passing: 77, dribbling: 76, defending: 86, physical: 83, price: 115000, rarity: 'rare' },
    { id: 204, name: 'Rúben Dias', rating: 88, position: 'CB', nation: 'Portugal', league: 'Premier League', club: 'Manchester City', pace: 62, shooting: 48, passing: 67, dribbling: 70, defending: 89, physical: 84, price: 140000, rarity: 'rare' },
    { id: 205, name: 'João Cancelo', rating: 86, position: 'RB', nation: 'Portugal', league: 'Saudi Pro League', club: 'Al-Hilal', pace: 85, shooting: 72, passing: 82, dribbling: 86, defending: 75, physical: 74, price: 68000, rarity: 'rare' },
  ];

  static searchPlayers(query: string): Player[] {
    const lowerQuery = query.toLowerCase();
    return this.players.filter(player =>
      player.name.toLowerCase().includes(lowerQuery) ||
      player.position.toLowerCase().includes(lowerQuery) ||
      player.club.toLowerCase().includes(lowerQuery) ||
      player.nation.toLowerCase().includes(lowerQuery)
    ).slice(0, 10);
  }

  static getPlayerById(id: number): Player | undefined {
    return this.players.find(p => p.id === id);
  }

  static getRandomPlayer(rarity?: string): Player {
    let pool = this.players;

    if (rarity) {
      pool = this.players.filter(p => p.rarity === rarity);
    }

    return pool[Math.floor(Math.random() * pool.length)];
  }

  static getPlayersByRating(minRating: number, maxRating: number = 99): Player[] {
    return this.players.filter(p => p.rating >= minRating && p.rating <= maxRating);
  }

  static getAllPlayers(): Player[] {
    return this.players;
  }
}
