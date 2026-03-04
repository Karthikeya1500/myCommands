const chalk = require("chalk")

class Greet_Command {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("greet <name>")
            .description("Greet someone with a friendly message")
            .action((name) => this.sayHello(name))
    }
    sayHello(name) {
        console.log(chalk.green.bold(`Hello ${name}! Welcome to myCLI!`))
    }
}

module.exports = Greet_Command
export {}
