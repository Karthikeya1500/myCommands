#!/usr/bin/env node
const CLIEngine = require("./cliEngine/cliEngine")
const Greet_Command = require("./commands/greetCommand")
const AddCommand = require("./commands/addCommand")
const MultiplyCommand = require("./commands/multiplyCommand")
const SubtractionCommand = require("./commands/subtractCommand")
const DivideCommand = require("./commands/divideCommand")
const WeatherCommand = require("./commands/weatherCommand")
const QuoteCommand = require("./commands/quoteCommand")
const PokemonCommand = require("./commands/pokemonCommand")
const CountryCommand = require("./commands/countryCommand")
const ReverseCommand = require("./commands/reverseCommand")
const PasswordCommand = require("./commands/passwordCommand")
const FileInfoCommand = require("./commands/fileInfoCommand")
const Init_TS = require("./commands/initTs")

const engine = new CLIEngine()
engine.registerCommand([
    Greet_Command,
    AddCommand,
    MultiplyCommand,
    SubtractionCommand,
    DivideCommand,
    WeatherCommand,
    QuoteCommand,
    PokemonCommand,
    CountryCommand,
    ReverseCommand,
    PasswordCommand,
    FileInfoCommand,
    Init_TS
])
engine.run()
export {}
