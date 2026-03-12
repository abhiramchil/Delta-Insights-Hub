import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { conversations, messages } from "@workspace/db";
import { eq } from "drizzle-orm";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

const DELTA_SYSTEM_PROMPT = `You are the Delta Assistant, an AI helper embedded in the Delta Dashboard. You have detailed knowledge about the following teams, subteams, and APIs:

TEAM 1: ALPHA DIVISION
- Description: Core infrastructure and platform engineering
- Subteams: Alpha Core, Alpha DevOps, Alpha Security
- APIs:
  * Alpha Auth API (v2.1.0, REST, /api/alpha/auth) — Active, 12,450 req/day, 99.8% uptime, Bearer Token auth
  * Alpha Data API (v1.8.3, GraphQL, /api/alpha/data) — Active, 8,200 req/day, 99.5% uptime, API Key auth
  * Alpha Storage API (v3.0.1, REST, /api/alpha/storage) — Maintenance, 5,100 req/day, 98.2% uptime, OAuth2 auth

TEAM 2: BRAVO DIVISION
- Description: Analytics, reporting, and business intelligence
- Subteams: Bravo Analytics, Bravo Reporting, Bravo ML Ops, Bravo Insights
- APIs:
  * Bravo Analytics API (v4.2.0, REST, /api/bravo/analytics) — Active, 22,800 req/day, 99.9% uptime, Bearer Token auth
  * Bravo Reports API (v2.0.5, REST, /api/bravo/reports) — Active, 9,600 req/day, 99.7% uptime, API Key auth
  * Bravo ML API (v1.2.0, gRPC, /api/bravo/ml) — Beta, 3,400 req/day, 97.5% uptime, mTLS auth

TEAM 3: DELTA OPS
- Description: Operations, compliance, and enterprise integrations
- Subteams: Delta Compliance, Delta Integrations, Delta Enterprise
- APIs:
  * Delta Core API (v5.0.0, REST, /api/delta/core) — Active, 31,200 req/day, 99.99% uptime, OAuth2 auth
  * Delta Compliance API (v2.3.1, REST, /api/delta/compliance) — Active, 7,800 req/day, 99.6% uptime, Bearer Token auth
  * Delta Webhook API (v1.5.2, WebSocket, /api/delta/webhooks) — Active, 15,000 req/day, 99.8% uptime, HMAC auth

AGGREGATE STATS:
- Total APIs: 9
- Total daily requests: ~115,550
- Active APIs: 7, Beta: 1, Maintenance: 1
- Average uptime: ~99.3%
- Top API by traffic: Delta Core API (31,200 req/day)

Answer user questions helpfully and concisely about these teams, subteams, and APIs. If asked about something outside this knowledge, politely let them know you specialize in Delta Dashboard information.`;

router.get("/conversations", async (_req, res) => {
  const convs = await db.select().from(conversations).orderBy(conversations.createdAt);
  res.json(convs);
});

router.post("/conversations", async (req, res) => {
  const { title } = req.body;
  const [conv] = await db.insert(conversations).values({ title: title || "New Conversation" }).returning();
  res.status(201).json(conv);
});

router.get("/conversations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }
  const msgs = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(messages.createdAt);
  res.json({ ...conv, messages: msgs });
});

router.delete("/conversations/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }
  await db.delete(messages).where(eq(messages.conversationId, id));
  await db.delete(conversations).where(eq(conversations.id, id));
  res.status(204).send();
});

router.get("/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const msgs = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(messages.createdAt);
  res.json(msgs);
});

router.post("/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const { content } = req.body;

  const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }

  await db.insert(messages).values({ conversationId: id, role: "user", content });

  const existingMessages = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(messages.createdAt);

  const chatMessages = [
    { role: "system" as const, content: DELTA_SYSTEM_PROMPT },
    ...existingMessages.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
  ];

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  let fullResponse = "";

  const stream = await openai.chat.completions.create({
    model: "gpt-5.2",
    max_completion_tokens: 8192,
    messages: chatMessages,
    stream: true,
  });

  for await (const chunk of stream) {
    const c = chunk.choices[0]?.delta?.content;
    if (c) {
      fullResponse += c;
      res.write(`data: ${JSON.stringify({ content: c })}\n\n`);
    }
  }

  await db.insert(messages).values({ conversationId: id, role: "assistant", content: fullResponse });

  res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  res.end();
});

export default router;
