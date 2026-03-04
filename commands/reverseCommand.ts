const chalk = require("chalk")

class ReverseCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("reverse <text>")
            .description("Reverse a given string")
            .action((text) => this.reverseText(text))
    }
    reverseText(text) {
        if (!text || text.trim().length === 0) {
            console.log(chalk.red("Please provide some text to reverse!"))
            return
        }
        const reversed = text.split("").reverse().join("")
        console.log(chalk.yellow(`Original:  `) + chalk.white(text))
        console.log(chalk.yellow(`Reversed:  `) + chalk.green.bold(reversed))
    }
}

module.exports = ReverseCommand
export {}
