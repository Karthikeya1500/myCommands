const axios = require("axios")
const chalk = require("chalk")

class PokemonCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("pokemon <name>")
            .description("Get info about a Pokemon")
            .option("-s, --stats", "Show base stats of the Pokemon")
            .action((name, options) => this.getPokemon(name, options))
    }
    async getPokemon(name, options) {
        try {
            const pokemonName = name.toLowerCase().trim()
            console.log(chalk.cyan(`Searching for ${pokemonName}...`))
            const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
            const pokemon = res.data

            const types = pokemon.types.map((t) => t.type.name).join(", ")
            const abilities = pokemon.abilities.map((a) => a.ability.name).join(", ")

            console.log(chalk.yellow.bold(`\n${pokemon.name.toUpperCase()}`))
            console.log(chalk.white(`   ID: `) + chalk.green(`#${pokemon.id}`))
            console.log(chalk.white(`   Type: `) + chalk.magenta(types))
            console.log(chalk.white(`   Height: `) + chalk.cyan(`${pokemon.height / 10} m`))
            console.log(chalk.white(`   Weight: `) + chalk.cyan(`${pokemon.weight / 10} kg`))
            console.log(chalk.white(`   Abilities: `) + chalk.blue(abilities))

            if (options.stats) {
                console.log(chalk.yellow.bold(`\n   Base Stats:`))
                pokemon.stats.forEach((stat) => {
                    const statName = stat.stat.name.padEnd(18)
                    const statValue = stat.base_stat
                    const bar = "█".repeat(Math.floor(statValue / 5))
                    console.log(chalk.white(`   ${statName}`) + chalk.green(`${statValue}\t`) + chalk.cyan(bar))
                })
            }
        } catch (error) {
            console.log(chalk.red(`Pokemon "${name}" not found. Check the name and try again.`))
        }
    }
}

module.exports = PokemonCommand
export {}
