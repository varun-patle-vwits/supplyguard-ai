
import "dotenv/config";

import { CopilotClient } from "@microsoft/copilot-sdk";

async function main(): Promise<void> {
  const client = new CopilotClient({
    mode: "coding-agent",
  });

  try {
    const session = await client.createSession({
      model: "empty",
      tools: {
        availableTools: [],
      },
    });

    const response = await session.sendAndWait({
      prompt: "which model are you using?",
    });

    const content = response?.data.content?.trim();

    if (!content) {
      throw new Error("Copilot SDK returned no assistant message content");
    }

    console.log("Copilot SDK responded:");
    console.log(content);
  } catch (error) {
    console.error("Copilot SDK smoke test failed:", error);
    process.exitCode = 1;
  } finally {
    await client.stop();
  }
}

void main();
