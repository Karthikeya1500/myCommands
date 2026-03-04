const axios = require("axios")
const chalk = require("chalk")

class CountryCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("country <name>")
            .description("Get information about a country")
            .option("-l, --languages", "Show languages spoken in the country")
            .action((name, options) => this.getCountry(name, options))
    }
    async getCountry(name, options) {
        try {
            const countryName = name.trim()
            console.log(chalk.cyan(`Looking up ${countryName}...`))
            const res = await axios.get(`https://restcountries.com/v3.1/name/${countryName}`)
            const country = res.data[0]

            const currencies = country.currencies
                ? Object.values(country.currencies).map((c: any) => `${c.name} (${c.symbol})`).join(", ")
                : "N/A"

            console.log(chalk.yellow.bold(`\n${country.name.common}`))
            console.log(chalk.white(`   Official Name: `) + chalk.green(country.name.official))
            console.log(chalk.white(`   Capital: `) + chalk.magenta(country.capital ? country.capital[0] : "N/A"))
            console.log(chalk.white(`   Region: `) + chalk.cyan(`${country.region} - ${country.subregion}`))
            console.log(chalk.white(`   Population: `) + chalk.blue(country.population.toLocaleString()))
            console.log(chalk.white(`   Currency: `) + chalk.yellow(currencies))
            console.log(chalk.white(`   Flag: `) + country.flag)

            if (options.languages) {
                const langs = country.languages
                    ? Object.values(country.languages).join(", ")
                    : "N/A"
                console.log(chalk.white(`   Languages: `) + chalk.green(langs))
            }
        } catch (error) {
            console.log(chalk.red(`Country "${name}" not found. Check the name and try again.`))
        }
    }
}

module.exports = CountryCommand
export {}
