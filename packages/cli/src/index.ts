#!/usr/bin/env node
import { config } from "dotenv";
import { Command } from "commander";
import { generateCommand } from "./commands/generate.js";
import { renderCommand } from "./commands/render.js";

config();

const program = new Command()
  .name("my-video")
  .description("AI-powered programmatic video generation")
  .version("0.1.0");

program.addCommand(generateCommand);
program.addCommand(renderCommand);

program.parse();
