# AWS Bedrock AI Customer Support Agent

A production-ready AI customer support agent built with **Amazon Bedrock**, **Amazon Nova Micro**, and **TypeScript**. Demonstrates agentic AI patterns with conversation memory, deployed entirely on AWS infrastructure.

## What It Does

- Connects to **Amazon Bedrock** using the Converse API
- Uses **Amazon Nova Micro** — Amazon's own foundation model
- Maintains **full conversation history** across the session
- Acts as an intelligent **customer support agent**
- Built with **TypeScript** for type safety and production readiness

## Architecture

```
User Input (CLI)
      ↓
TypeScript Agent (src/agent.ts)
      ↓
AWS SDK v3 (@aws-sdk/client-bedrock-runtime)
      ↓
Amazon Bedrock Converse API (us-east-1)
      ↓
Amazon Nova Micro (amazon.nova-micro-v1:0)
      ↓
AI Response → Conversation History → User
```

## Tech Stack

- **Runtime**: Node.js + TypeScript
- **AI Service**: Amazon Bedrock (Converse API)
- **AI Model**: Amazon Nova Micro (amazon.nova-micro-v1:0)
- **AWS SDK**: @aws-sdk/client-bedrock-runtime v3
- **Region**: us-east-1 (N. Virginia)

## Setup

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/bedrock-agent-demo.git
cd bedrock-agent-demo
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure AWS credentials
```bash
cp .env.example .env
```
Edit `.env` and add your AWS credentials:
```
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
AWS_REGION=us-east-1
```

### 4. Run the agent
```bash
npm start
```

## AWS Requirements

- AWS Account with Amazon Bedrock access
- IAM user with `AmazonBedrockFullAccess` policy
- Region: `us-east-1` (N. Virginia)

## Example Conversation

```
========================================
  AWS Bedrock AI Customer Support Agent
========================================
  Powered by Amazon Bedrock + Claude AI
  Built with TypeScript + AWS SDK

You: What AWS services do you support?

Agent: I can help you with a wide range of AWS services including 
EC2, S3, Lambda, DynamoDB, and of course Amazon Bedrock for AI 
workloads. What specific service do you need help with?

You: How do I deploy an AI agent on AWS?

Agent: To deploy an AI agent on AWS, you can use Amazon Bedrock 
AgentCore which provides a comprehensive set of tools for building 
and deploying agents. The process involves...
```

## Key Features Demonstrated

- **Amazon Bedrock Integration** - Direct API calls using AWS SDK v3
- **Conversation Memory** - Full chat history maintained per session
- **TypeScript** - Fully typed, production-ready code
- **Agent Pattern** - System prompts, multi-turn conversations
- **AWS Best Practices** - Environment-based credentials, proper error handling

## Author

Chandan Gupta — Full Stack AI Engineer
