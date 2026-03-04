const axios = require("axios")
const chalk = require("chalk")

class QuoteCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("quote")
            .description("Get a random inspirational quote")
            .action(() => this.getQuote())
    }
    async getQuote() {
        try {
            console.log(chalk.cyan("Fetching a random quote..."))
            const res = await axios.get("https://zenquotes.io/api/random")
            const quote = res.data[0]

            console.log(chalk.yellow.bold(`\n"${quote.q}"`))
            console.log(chalk.gray(`   — ${quote.a}\n`))
        } catch (error) {
            console.log(chalk.red("Could not fetch quote. Try again later."))
        }
    }
}

module.exports = QuoteCommand
export {}
