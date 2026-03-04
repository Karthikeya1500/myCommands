const axios = require("axios")
const chalk = require("chalk")

class WeatherCommand {
    program;
    constructor(program) {
        this.program = program
    }
    register() {
        this.program
            .command("weather <city>")
            .description("Get current weather info for a city")
            .option("-d, --detailed", "Show detailed weather info")
            .action((city, options) => this.getWeather(city, options))
    }
    async getWeather(city, options) {
        try {
            console.log(chalk.cyan(`Fetching weather for ${city}...`))
            const res = await axios.get(`https://wttr.in/${city}?format=j1`, { timeout: 10000 })
            const current = res.data.current_condition[0]
            const location = res.data.nearest_area[0]

            console.log(chalk.blue.bold(`\nWeather in ${location.areaName[0].value}, ${location.country[0].value}`))
            console.log(chalk.white(`   Temperature: `) + chalk.yellow.bold(`${current.temp_C}°C`))
            console.log(chalk.white(`   Humidity: `) + chalk.cyan(`${current.humidity}%`))
            console.log(chalk.white(`   Wind Speed: `) + chalk.green(`${current.windspeedKmph} km/h`))
            console.log(chalk.white(`   Condition: `) + chalk.magenta(current.weatherDesc[0].value))

            if (options.detailed) {
                console.log(chalk.white(`   Visibility: `) + chalk.yellow(`${current.visibility} km`))
                console.log(chalk.white(`   Wind Dir: `) + chalk.green(current.winddir16Point))
                console.log(chalk.white(`   Feels Like: `) + chalk.yellow(`${current.FeelsLikeC}°C`))
                console.log(chalk.white(`   UV Index: `) + chalk.red(current.uvIndex))
            }
        } catch (error) {
            console.log(chalk.red(`Could not fetch weather for "${city}". Check the city name and try again.`))
        }
    }
}

module.exports = WeatherCommand
export {}
