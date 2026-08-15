import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";

const MODEL_ID = "amazon.nova-micro-v1:0";
const REGION = "us-east-1";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export class BedrockAgent {
  private client: BedrockRuntimeClient;
  private conversationHistory: Message[] = [];
  private systemPrompt: string;

  constructor() {
    this.client = new BedrockRuntimeClient({ region: REGION });
    this.systemPrompt = `You are a helpful AI customer support agent for a technology company called AgentCore Solutions.
You are knowledgeable, professional, and friendly.
You help customers with their questions about AI products, cloud services, and technical issues.
You have deep knowledge of AWS services, AI agents, and cloud architecture.
Keep responses concise, clear, and helpful.`;
  }

  async chat(userMessage: string): Promise<string> {
    this.conversationHistory.push({
      role: "user",
      content: userMessage,
    });

    const messages = this.conversationHistory.map((msg) => ({
      role: msg.role,
      content: [{ text: msg.content }],
    }));

    const command = new ConverseCommand({
      modelId: MODEL_ID,
      system: [{ text: this.systemPrompt }],
      messages: messages,
      inferenceConfig: {
        maxTokens: 1024,
        temperature: 0.7,
      },
    });

    const response = await this.client.send(command);
    const assistantMessage = response.output?.message?.content?.[0]?.text ?? "";

    this.conversationHistory.push({
      role: "assistant",
      content: assistantMessage,
    });

    return assistantMessage;
  }

  getHistory(): Message[] {
    return this.conversationHistory;
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }
}
