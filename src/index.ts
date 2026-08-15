import * as readline from "readline";
import * as dotenv from "dotenv";
import { BedrockAgent } from "./agent";

dotenv.config();

const agent = new BedrockAgent();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("\n========================================");
console.log("  AWS Bedrock AI Customer Support Agent");
console.log("========================================");
console.log("  Powered by Amazon Bedrock + Nova Micro");
console.log("  Built with TypeScript + AWS SDK");
console.log("----------------------------------------");
console.log("  Commands:");
console.log("  'exit'  - Quit the agent");
console.log("  'clear' - Reset conversation");
console.log("========================================\n");

const askQuestion = (): void => {
  rl.question("You: ", async (input) => {
    const userInput = input.trim();

    if (!userInput) {
      askQuestion();
      return;
    }

    if (userInput.toLowerCase() === "exit") {
      console.log("\nAgent: Goodbye! Have a great day!\n");
      rl.close();
      return;
    }

    if (userInput.toLowerCase() === "clear") {
      agent.clearHistory();
      console.log("\n[Conversation history cleared]\n");
      askQuestion();
      return;
    }

    try {
      const response = await agent.chat(userInput);
      console.log(`\nAgent: ${response}\n`);
    } catch (error: any) {
      console.error(`\nError: ${error.message}`);
      console.error(`Error Code: ${error.name}`);
      console.error(`Full Error: ${JSON.stringify(error, null, 2)}\n`);
    }

    askQuestion();
  });
};

askQuestion();
