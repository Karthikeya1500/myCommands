const chalk = require("chalk")
const fs = require("fs")
const path = require("path")

class FileInfoCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("fileinfo <filename>")
            .description("Get information about a file")
            .action((filename) => this.getFileInfo(filename))
    }
    getFileInfo(filename) {
        const filePath = path.resolve(filename)

        if (!fs.existsSync(filePath)) {
            console.log(chalk.red(`File "${filename}" does not exist!`))
            return
        }

        const stats = fs.statSync(filePath)
        const ext = path.extname(filePath) || "No extension"
        const sizeKB = (stats.size / 1024).toFixed(2)

        console.log(chalk.blue.bold(`\nFile Info: ${path.basename(filePath)}`))
        console.log(chalk.white(`   Path: `) + chalk.green(filePath))
        console.log(chalk.white(`   Size: `) + chalk.yellow(`${sizeKB} KB`))
        console.log(chalk.white(`   Extension: `) + chalk.magenta(ext))
        console.log(chalk.white(`   Created: `) + chalk.cyan(stats.birthtime.toLocaleString()))
        console.log(chalk.white(`   Modified: `) + chalk.cyan(stats.mtime.toLocaleString()))
        console.log(chalk.white(`   Is Directory: `) + chalk.yellow(stats.isDirectory() ? "Yes" : "No"))
    }
}

module.exports = FileInfoCommand
export {}
