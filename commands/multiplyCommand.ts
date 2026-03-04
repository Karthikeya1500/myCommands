const chalk = require("chalk")

class MultiplyCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("multiply <n1> <n2>")
            .description("Multiply two numbers")
            .action((n1, n2) => this.Multiply(n1, n2))
    }
    Multiply(n1, n2) {
        if (isNaN(n1) || isNaN(n2)) {
            console.log(chalk.red("Please provide valid numbers!"))
            return
        }
        const result = Number(n1) * Number(n2)
        console.log(chalk.yellow(`${n1} x ${n2} = `) + chalk.green.bold(result))
    }
}

module.exports = MultiplyCommand
export {}
