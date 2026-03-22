import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const client = new OpenAI({
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.DEEPSEEK_API_KEY,
  });

  try {
    const { clientName, product, dealValue, painPoints, competitor, timeline } = await req.json();

    const prompt = `You are an expert sales proposal writer and business consultant. Generate a polished, persuasive business proposal executive summary for the following deal:

**Client Name:** ${clientName || "[Client Company Name]"}
**Product / Service Being Sold:** ${product || "AI-powered analytics platform"}
**Estimated Deal Value:** ${dealValue || "$50,000 - $100,000 ARR"}
**Client's Key Pain Points:** ${painPoints || "Manual reporting, siloed data, lack of real-time visibility into operations"}
**Competitor They're Replacing/Evaluating:** ${competitor || "Existing manual spreadsheet process"}
**Expected Timeline to Close:** ${timeline || "30-60 days"}

Generate a complete executive proposal summary with ALL of the following sections:

## 1. Executive Summary (150 words max)
A compelling, one-page overview written as a formal business letter. It should:
- Open with the client's specific challenge (specific, not generic)
- Present your solution as the clear answer
- Highlight 2-3 quantified expected outcomes
- Close with the recommended next step

## 2. Problem Statement
Write a detailed problem statement (3 paragraphs) that:
- Names the specific pain points with concrete examples
- Quantifies the cost of the problem (revenue lost, time wasted, risk created)
- Explains why traditional solutions have failed
- Sets up the rationale for your solution

## 3. Proposed Solution
Describe the solution in detail:
- Overview of the product/service (3-4 sentences)
- How it specifically addresses each pain point named above
- Implementation approach and timeline
- Key milestones in the first 90 days
- Resources required from the client side

## 4. Expected Business Outcomes
Quantify expected ROI across 3 dimensions:
- Financial impact (revenue gained, cost savings)
- Operational efficiency (% time saved, process speed improvements)
- Strategic value (competitive advantage, risk reduction)
Include realistic, defensible numbers (use reasonable benchmarks)

## 5. Investment & Pricing
Present the pricing in a clear table format:
- Base package / core offering
- Add-ons / premium tiers
- Implementation / onboarding fees
- Annual vs. monthly pricing options
- Volume or multi-year discounts (if applicable)
Then write 2-3 sentences positioning the price as an investment, not a cost.

## 6. Why [Client Name] Should Choose Us
Write a compelling section that:
- Acknowledges the competitor/alternative evaluation
- Positions your unique advantages (3 specific differentiators)
- Shows social proof: 2 relevant customer success stories (use realistic company types and outcomes)
- Reinforces your commitment to their success

## 7. Terms & Conditions Summary
Outline proposed commercial terms:
- Contract length (initial and renewal)
- Payment terms
- SLA / uptime guarantees
- Support level included
- Exit/cliff provisions

## 8. Recommended Next Steps
Write a 5-step action plan with timeline:
- Step 1: Proposal review meeting (Day 1-3)
- Step 2: Stakeholder alignment calls (Day 5-10)
- Step 3: Technical evaluation / demo (Day 12-18)
- Step 4: Legal/contract review (Day 20-30)
- Step 5: Signature and kickoff (Day 30-45)

Format as a professional business document. Use confident, executive-level language throughout. Every section should be ready to present to a C-suite buyer.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a senior sales consultant and proposal writer with 15+ years crafting winning business proposals for Fortune 500 companies and high-growth SaaS firms. You write proposals that close deals.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 4500,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
