const chalk = require("chalk")

class AddCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("add <n1> <n2>")
            .description("Add two numbers together")
            .action((n1, n2) => this.add(n1, n2))
    }
    add(n1, n2) {
        if (isNaN(n1) || isNaN(n2)) {
            console.log(chalk.red("Please provide valid numbers!"))
            return
        }
        const result = Number(n1) + Number(n2)
        console.log(chalk.yellow(`${n1} + ${n2} = `) + chalk.green.bold(result))
    }
}

module.exports = AddCommand
export {}
