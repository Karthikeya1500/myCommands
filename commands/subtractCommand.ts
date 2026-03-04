const chalk = require("chalk")

class SubtractionCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("subtract <n1> <n2>")
            .description("Subtract second number from first")
            .action((n1, n2) => this.Subtraction(n1, n2))
    }
    Subtraction(n1, n2) {
        if (isNaN(n1) || isNaN(n2)) {
            console.log(chalk.red("Please provide valid numbers!"))
            return
        }
        const result = Number(n1) - Number(n2)
        console.log(chalk.yellow(`${n1} - ${n2} = `) + chalk.green.bold(result))
    }
}

module.exports = SubtractionCommand
export {}
