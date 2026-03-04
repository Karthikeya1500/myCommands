const chalk = require("chalk")

class PasswordCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("genpass")
            .description("Generate a random password")
            .option("-l, --length <number>", "Length of the password", "12")
            .action((options) => this.generatePassword(options))
    }
    generatePassword(options) {
        const length = parseInt(options.length)
        if (isNaN(length) || length < 4) {
            console.log(chalk.red("Password length must be a number and at least 4!"))
            return
        }

        const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        const lowercase = "abcdefghijklmnopqrstuvwxyz"
        const numbers = "0123456789"
        const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?"
        const allChars = uppercase + lowercase + numbers + symbols

        let password = ""
        password += uppercase[Math.floor(Math.random() * uppercase.length)]
        password += lowercase[Math.floor(Math.random() * lowercase.length)]
        password += numbers[Math.floor(Math.random() * numbers.length)]
        password += symbols[Math.floor(Math.random() * symbols.length)]

        for (let i = 4; i < length; i++) {
            password += allChars[Math.floor(Math.random() * allChars.length)]
        }

        password = password.split("").sort(() => Math.random() - 0.5).join("")

        console.log(chalk.green.bold(`\nGenerated Password (${length} chars):`))
        console.log(chalk.yellow.bold(`   ${password}\n`))
    }
}

module.exports = PasswordCommand
export {}
