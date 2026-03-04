# myCLI - Custom CLI Tool

A fully functional CLI tool built with **Node.js + TypeScript** using **Object-Oriented Programming** concepts. This tool includes 13 custom commands with API integrations, colored output, flags/options, and input validation.

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/myCommand.git
cd myCommand
```

2. Install dependencies
```bash
npm install
```

3. Run any command using
```bash
npx ts-node cli.ts <command> [arguments]
```

---

## Available Commands (13 Total)

### Math Commands

| Command | Description | Example |
|---------|-------------|---------|
| `add <n1> <n2>` | Add two numbers | `npx ts-node cli.ts add 10 20` |
| `subtract <n1> <n2>` | Subtract second number from first | `npx ts-node cli.ts subtract 50 20` |
| `multiply <n1> <n2>` | Multiply two numbers | `npx ts-node cli.ts multiply 5 6` |
| `divide <n1> <n2>` | Divide first number by second | `npx ts-node cli.ts divide 100 4` |

### API Commands

| Command | Description | Example |
|---------|-------------|---------|
| `weather <city>` | Get current weather info | `npx ts-node cli.ts weather London` |
| `quote` | Get a random inspirational quote | `npx ts-node cli.ts quote` |
| `pokemon <name>` | Get info about a Pokemon | `npx ts-node cli.ts pokemon pikachu` |
| `country <name>` | Get information about a country | `npx ts-node cli.ts country india` |

### Utility Commands

| Command | Description | Example |
|---------|-------------|---------|
| `greet <name>` | Greet someone with a friendly message | `npx ts-node cli.ts greet Karthikeya` |
| `reverse <text>` | Reverse a given string | `npx ts-node cli.ts reverse "hello"` |
| `genpass` | Generate a random password | `npx ts-node cli.ts genpass` |
| `fileinfo <filename>` | Get information about a file | `npx ts-node cli.ts fileinfo package.json` |
| `init_ts <folderName>` | Initialize a new TypeScript project | `npx ts-node cli.ts init_ts myProject` |

---

## Flags & Options

| Command | Flag | Description |
|---------|------|-------------|
| `weather` | `-d, --detailed` | Show detailed weather info (visibility, UV index, feels like) |
| `pokemon` | `-s, --stats` | Show base stats of the Pokemon |
| `country` | `-l, --languages` | Show languages spoken in the country |
| `genpass` | `-l, --length <number>` | Set password length (default: 12) |
| Global | `-v, --version` | Display the current version |
| Global | `-h, --help` | Display help for all commands |

---

## Example Usage

```bash
# Greet someone
npx ts-node cli.ts greet Karthikeya
# Output: Hello Karthikeya! Welcome to myCLI!

# Math operations
npx ts-node cli.ts add 10 20
# Output: 10 + 20 = 30

npx ts-node cli.ts divide 10 0
# Output: Cannot divide by zero!

# Get weather for a city
npx ts-node cli.ts weather Hyderabad
npx ts-node cli.ts weather London --detailed

# Get a random quote
npx ts-node cli.ts quote

# Get Pokemon info with stats
npx ts-node cli.ts pokemon pikachu --stats

# Get country info with languages
npx ts-node cli.ts country india --languages

# Reverse a string
npx ts-node cli.ts reverse "hello world"
# Output: Reversed: dlrow olleh

# Generate a password with custom length
npx ts-node cli.ts genpass --length 20

# Get file info
npx ts-node cli.ts fileinfo package.json

# Initialize a new TypeScript project
npx ts-node cli.ts init_ts myNewProject

# Show all commands
npx ts-node cli.ts --help

# Show version
npx ts-node cli.ts -v
```

---

## APIs Used

1. **Weather API** - [wttr.in](https://wttr.in) - Get real-time weather data
2. **Quote API** - [ZenQuotes](https://zenquotes.io) - Random inspirational quotes
3. **Pokemon API** - [PokeAPI](https://pokeapi.co) - Pokemon information and stats
4. **Country API** - [REST Countries](https://restcountries.com) - Country data and details

---

## Project Structure

```
myCommand/
├── cli.ts                          # Main entry point
├── cliEngine/
│   └── cliEngine.ts                # CLI Engine class (registers & runs commands)
├── commands/
│   ├── greetCommand.ts             # Greet command
│   ├── addCommand.ts               # Add command
│   ├── subtractCommand.ts          # Subtract command
│   ├── multiplyCommand.ts          # Multiply command
│   ├── divideCommand.ts            # Divide command
│   ├── weatherCommand.ts           # Weather API command
│   ├── quoteCommand.ts             # Quote API command
│   ├── pokemonCommand.ts           # Pokemon API command
│   ├── countryCommand.ts           # Country API command
│   ├── reverseCommand.ts           # String reverse command
│   ├── passwordCommand.ts          # Password generator command
│   ├── fileInfoCommand.ts          # File info command
│   └── initTs.ts                   # Initialize TypeScript project command
├── package.json
└── tsconfig.json
```

---

## OOP Concepts Used

- **Classes** - Each command is its own class (e.g., `WeatherCommand`, `PokemonCommand`, `Init_TS`)
- **Objects** - Command instances are created by the CLI Engine via `new comandClass(this.program)`
- **Encapsulation** - Each command class handles its own logic internally
- **Constructor** - Every class takes `program` as a constructor parameter
- **Methods** - Each class has `register()` and its own action methods like `getWeather()`, `getPokemon()`, `run()` etc.

---

## Features

- 13 custom commands
- 4 API integrations (Weather, Quote, Pokemon, Country)
- Colored CLI output using Chalk
- Flags and options support
- Input validation (number checks, divide by zero, etc.)
- Help descriptions for every command
- Version command
- OOP structure with classes
- Project scaffolding with `init_ts`

---

## Tech Stack

- **Node.js** - Runtime
- **TypeScript** - Language
- **Commander.js** - CLI framework
- **Axios** - HTTP client for API calls
- **Chalk** - Colored terminal output
