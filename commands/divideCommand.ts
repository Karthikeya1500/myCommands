const chalk = require("chalk")

class DivideCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("divide <n1> <n2>")
            .description("Divide first number by second number")
            .action((n1, n2) => this.divide(n1, n2))
    }
    divide(n1, n2) {
        if (isNaN(n1) || isNaN(n2)) {
            console.log(chalk.red("Please provide valid numbers!"))
            return
        }
        if (Number(n2) === 0) {
            console.log(chalk.red("Cannot divide by zero!"))
            return
        }
        const result = Number(n1) / Number(n2)
        console.log(chalk.yellow(`${n1} / ${n2} = `) + chalk.green.bold(result))
    }
}

module.exports = DivideCommand
export {}
