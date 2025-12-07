# ⚽ FC26 Ultimate Team Discord Bot

A comprehensive Discord bot for FC26 Ultimate Team with player search, squad building, market tracking, SBC help, pack simulation, and more!

## 🌟 Features

### 1️⃣ Player Search (`/player`)
- Search for any player in the database
- View detailed stats (Pace, Shooting, Passing, Dribbling, Defending, Physical)
- See player rating, position, nation, league, and club
- Check current market prices
- Beautiful embedded cards with rarity colors

### 2️⃣ Player Comparison (`/compare`)
- Compare two players side-by-side
- Detailed stat-by-stat breakdown
- Clear visual indicators showing which player is better in each category
- Market value comparison
- Personalized recommendations based on player strengths

### 3️⃣ Pack Simulator (`/pack`)
- Simulate opening different pack types:
  - Bronze Pack (400 coins)
  - Silver Pack (2.5K coins)
  - Gold Pack (5K coins)
  - Premium Gold Pack (7.5K coins)
  - Jumbo Premium Gold Pack (15K coins)
- See your packed players and total value
- Calculate profit/loss on pack openings
- Realistic pack weight simulation

### 4️⃣ Market Tracker (`/market`)
- Real-time player price tracking
- 24-hour price trend analysis
- Lowest and highest prices (7-day range)
- Market forecasts and predictions
- Trading tips and best times to buy/sell

### 5️⃣ Squad Builder (`/squad`)
- Multiple formation options:
  - 4-3-3 Attack
  - 4-4-2
  - 4-2-3-1
  - 3-5-2
  - 4-1-2-1-2 Narrow
- Playstyle recommendations (Pace, Possession, Counter, Long Ball)
- Chemistry calculation tips
- Formation-specific strategies
- Player position guides

### 6️⃣ SBC Helper (`/sbc`)
- Solutions for popular Squad Building Challenges
- Budget player suggestions
- Chemistry optimization tips
- Step-by-step completion guides
- Cost-effective solutions

### 7️⃣ Help Command (`/help`)
- Complete command reference
- Feature overview
- Pro tips for using the bot

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- A Discord Bot Token

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd futtradersbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Discord credentials:
   ```env
   DISCORD_TOKEN=your_discord_bot_token_here
   CLIENT_ID=your_bot_client_id_here
   ```

4. **Build the project**
   ```bash
   npm run build
   ```

5. **Start the bot**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

## 🔧 Setting Up Your Discord Bot

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Go to the "Bot" section and click "Add Bot"
4. Copy the bot token and add it to your `.env` file
5. Enable the following Privileged Gateway Intents:
   - Message Content Intent
   - Server Members Intent (optional)
6. Go to "OAuth2" > "URL Generator"
7. Select scopes: `bot` and `applications.commands`
8. Select bot permissions:
   - Send Messages
   - Embed Links
   - Read Message History
   - Use Slash Commands
9. Copy the generated URL and invite the bot to your server

## 📝 Available Commands

| Command | Description |
|---------|-------------|
| `/player <name>` | Search for a player and view their stats |
| `/compare <player1> <player2>` | Compare two players side-by-side |
| `/pack <type>` | Simulate opening a pack |
| `/market <player>` | Check player market prices and trends |
| `/squad <formation> [playstyle]` | Get squad building tips |
| `/sbc <challenge>` | Get help with Squad Building Challenges |
| `/help` | View all available commands |

## 🎮 Usage Examples

```
/player Mbappé
/compare Haaland Mbappé
/pack jumbo
/market Bellingham
/squad 4-3-3 pace
/sbc Elite Squad
```

## 🏗️ Project Structure

```
futtradersbot/
├── src/
│   ├── commands/
│   │   ├── playerSearch.ts    # Player search command
│   │   ├── comparePlayer.ts   # Player comparison
│   │   ├── packSimulator.ts   # Pack opening simulator
│   │   ├── marketTracker.ts   # Market price tracker
│   │   ├── squadBuilder.ts    # Squad building helper
│   │   ├── sbcHelper.ts       # SBC solutions
│   │   ├── help.ts            # Help command
│   │   └── index.ts           # Command exports
│   ├── services/
│   │   └── playerData.ts      # Player database
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   └── index.ts               # Main bot file
├── dist/                       # Compiled JavaScript
├── .env                        # Environment variables (create this)
├── .env.example               # Environment template
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🔌 Tech Stack

- **TypeScript** - Type-safe code
- **Discord.js v14** - Discord API wrapper
- **Node.js** - Runtime environment
- **dotenv** - Environment variable management

## 🎨 Features Breakdown

### Player Database
The bot includes a curated database of 25+ players including:
- Top-tier stars (Mbappé, Haaland, Vinícius Jr.)
- Premier League standouts
- Icons and legends
- Budget-friendly options

### Market Simulation
Realistic price tracking with:
- Dynamic price trends
- Historical data simulation
- Market forecasts
- Trading recommendations

### Chemistry System
Smart chemistry calculations considering:
- Formation compatibility
- League/nation links
- Position accuracy
- Manager bonuses

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more players to the database
- Implement new commands
- Improve existing features
- Fix bugs
- Enhance documentation

## 📄 License

MIT License - feel free to use this bot for your own Discord server!

## 🆘 Support

If you encounter any issues:
1. Check that your `.env` file is configured correctly
2. Ensure you have the latest dependencies (`npm install`)
3. Verify your Discord bot has proper permissions
4. Check the console for error messages

## 🎯 Roadmap

Future features planned:
- [ ] Real-time data integration with FUT APIs
- [ ] Player evolution tracking
- [ ] Weekend League rewards calculator
- [ ] Division Rivals rank tracker
- [ ] Team building optimizer with chemistry solver
- [ ] Custom player price alerts
- [ ] Trading profit calculator
- [ ] Historical player stats

---

**Made with ⚽ for the FUT Trading community**
