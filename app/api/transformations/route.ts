import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { transformContent, fetchUrlContent, extractYouTubeTranscript } from "@/lib/ai";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();

const transformationSchema = z.object({
  inputType: z.enum(["text", "url", "youtube"]),
  inputContent: z.string().min(1).max(5000),
  transformationType: z.enum([
    "twitter-thread",
    "linkedin-post",
    "newsletter-summary",
    "video-script",
    "blog-post",
    "email-sequence",
    "faq",
  ]),
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validatedData = transformationSchema.parse(body);

    // Check transformation limits for free users
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { isPro: true },
    });

    if (!user?.isPro) {
      // Count transformations this month
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);

      const count = await prisma.transformation.count({
        where: {
          userId: session.user.id,
          createdAt: { gte: startOfMonth },
        },
      });

      if (count >= 5) {
        return NextResponse.json(
          { error: "Monthly limit reached. Upgrade to Pro for unlimited transformations." },
          { status: 429 }
        );
      }
    }

    // Process input based on type
    let processedContent = validatedData.inputContent;

    if (validatedData.inputType === "url") {
      processedContent = await fetchUrlContent(validatedData.inputContent);
    } else if (validatedData.inputType === "youtube") {
      processedContent = await extractYouTubeTranscript(validatedData.inputContent);
    }

    // Transform content
    const outputContent = await transformContent(
      processedContent,
      validatedData.transformationType
    );

    // Save transformation
    const transformation = await prisma.transformation.create({
      data: {
        userId: session.user.id,
        inputType: validatedData.inputType,
        inputContent: validatedData.inputContent,
        transformationType: validatedData.transformationType,
        outputContent,
      },
    });

    return NextResponse.json({
      id: transformation.id,
      outputContent: transformation.outputContent,
      transformationType: transformation.transformationType,
      createdAt: transformation.createdAt,
    });
  } catch (error) {
    console.error("Transformation error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input data" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to transform content. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const where: any = { userId: session.user.id };
    if (type) {
      where.transformationType = type;
    }

    const [transformations, total] = await Promise.all([
      prisma.transformation.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.transformation.count({ where }),
    ]);

    return NextResponse.json({
      transformations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get transformations error:", error);
    return NextResponse.json(
      { error: "Failed to fetch transformations" },
      { status: 500 }
    );
  }
}
