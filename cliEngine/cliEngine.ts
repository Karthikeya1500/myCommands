const { Command } = require("commander")
const chalk = require("chalk")

class CLI_Engine {
    program;
    constructor() {
        this.program = new Command()
        this.program
            .name("mycli")
            .description(chalk.cyan("A custom CLI tool with useful commands and API integrations"))
            .version("1.0.0", "-v, --version", "Display the current version")
    }
    registerCommand(comands) {
        comands.forEach((comandClass) => {
            const commandInstance = new comandClass(this.program)
            commandInstance.register()
        })
    }
    run() {
        this.program.parse()
    }
}

module.exports = CLI_Engine
export {}
