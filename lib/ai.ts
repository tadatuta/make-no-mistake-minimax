import OpenAI from "openai";
import { TransformationType } from "@/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const TRANSFORMATION_PROMPTS: Record<TransformationType, string> = {
  "twitter-thread": `Transform the following content into a compelling Twitter thread (5-10 tweets).
Each tweet should be max 280 characters.
Use numbered format (1/X, 2/X, etc.) at the start of each tweet.
Make each tweet engaging and include a hook.
Separate each tweet with "---TWEET---" delimiter.

Content:
{content}`,

  "linkedin-post": `Transform the following content into a professional LinkedIn post.
Max 3000 characters.
Include:
- A hook that grabs attention
- Main points from the content
- A call-to-action at the end
Make it engaging, professional, and authentic.

Content:
{content}`,

  "newsletter-summary": `Create a newsletter summary from the following content.
Include:
- A catchy headline
- 3-5 bullet points of key insights
- A brief intro (1-2 sentences)
- A brief outro with call-to-action
Make it concise, engaging, and newsletter-style.

Content:
{content}`,

  "video-script": `Transform the following content into a 2-3 minute video script.
Include:
- A hook (first 10 seconds)
- Main content points (converted to conversational script)
- A strong call-to-action at the end
Make it conversational, engaging, and ready-to-record.

Content:
{content}`,

  "blog-post": `Rewrite the following content as a new blog post.
Requirements:
- Different angle or style from original
- Engaging intro, well-structured body, conclusion
- Improve flow and readability
- Maintain all key points
- Add subheadings where appropriate

Content:
{content}`,

  "email-sequence": `Create a 3-email sequence from the following content.
Email 1 (Welcome): Introduce yourself and deliver value
Email 2 (Value): Expand on key points, build trust
Email 3 (CTA): Strong call-to-action
Separate each email with "---EMAIL---" delimiter.
Make each email professional and conversion-focused.

Content:
{content}`,

  "faq": `Extract 5-10 FAQ items from the following content.
Format each as:
Q: [Question]
A: [Answer]
Make questions common and relevant, answers concise and helpful.

Content:
{content}`,
};

export async function transformContent(
  content: string,
  transformationType: TransformationType
): Promise<string> {
  const prompt = TRANSFORMATION_PROMPTS[transformationType].replace(
    "{content}",
    content
  );

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a professional content strategist and copywriter. Transform the given content into the requested format with high quality and engagement.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    return completion.choices[0]?.message?.content || "Failed to generate content";
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("Failed to transform content. Please try again.");
  }
}

export async function fetchUrlContent(url: string): Promise<string> {
  try {
    // Using a simple fetch - in production you'd want to use a proper content extraction library
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; ContentButterfly/1.0)",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch URL");
    }

    const html = await response.text();

    // Simple content extraction - in production use @mozilla/readability
    const text = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    // Limit to first 5000 words
    const words = text.split(/\s+/).slice(0, 5000);
    return words.join(" ");
  } catch (error) {
    console.error("URL fetch error:", error);
    throw new Error("Failed to fetch content from URL");
  }
}

export async function extractYouTubeTranscript(videoUrl: string): Promise<string> {
  // In production, you would use YouTube Data API or a transcript extraction library
  // For MVP, we'll simulate this with a placeholder
  throw new Error("YouTube transcript extraction is not available in MVP. Please paste your content directly.");
}
