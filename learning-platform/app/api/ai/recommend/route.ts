import { NextRequest, NextResponse } from 'next/server';

// Mock AI recommendation engine
// In production, replace this with actual AI/ML service calls
function generateRecommendations(params: {
  userId: string;
  courseId?: string;
  progress: number;
  preferences?: {
    topics: string[];
    difficulty: 'easy' | 'medium' | 'hard';
  };
  context?: string;
}) {
  const { courseId, progress, preferences } = params;

  // Seeded random for deterministic results
  const seed = courseId ? courseId.length : 42;
  const random = (min: number, max: number) => {
    return Math.floor((Math.sin(seed) * 10000) % (max - min + 1)) + min;
  };

  const recommendations = [];

  // Generate recommendations based on progress
  if (progress < 30) {
    recommendations.push({
      id: `rec_${Date.now()}_1`,
      title: 'Dasar-dasar yang Perlu Kamu Kuasai',
      type: 'article' as const,
      estimatedTimeMin: 15,
      reason: 'Kamu baru memulai perjalanan belajar. Artikel ini akan membantu membangun fondasi yang kuat.',
    });
  } else if (progress < 70) {
    recommendations.push({
      id: `rec_${Date.now()}_2`,
      title: 'Latihan Praktis untuk Tingkat Menengah',
      type: 'exercise' as const,
      estimatedTimeMin: 25,
      reason: 'Kamu sudah memahami dasar-dasarnya. Saatnya mempraktikkan dengan latihan hands-on.',
    });
  } else {
    recommendations.push({
      id: `rec_${Date.now()}_3`,
      title: 'Teknik Advanced dan Best Practices',
      type: 'video' as const,
      estimatedTimeMin: 30,
      reason: 'Kamu hampir menyelesaikan kursus! Video ini akan membawa skillmu ke level berikutnya.',
    });
  }

  // Add topic-specific recommendations
  if (preferences?.topics && preferences.topics.length > 0) {
    const topic = preferences.topics[0];
    recommendations.push({
      id: `rec_${Date.now()}_4`,
      title: `Deep Dive: ${topic.charAt(0).toUpperCase() + topic.slice(1)}`,
      type: 'video' as const,
      estimatedTimeMin: 20,
      reason: `Berdasarkan preferensimu, kami merekomendasikan materi mendalam tentang ${topic}.`,
    });
  }

  // Add difficulty-based recommendation
  if (preferences?.difficulty) {
    const difficultyLabels = {
      easy: 'Pemula',
      medium: 'Menengah',
      hard: 'Lanjutan',
    };
    recommendations.push({
      id: `rec_${Date.now()}_5`,
      title: `Challenge ${difficultyLabels[preferences.difficulty]}`,
      type: 'exercise' as const,
      estimatedTimeMin: random(15, 30),
      reason: `Tantangan yang sesuai dengan level ${difficultyLabels[preferences.difficulty]} untuk menguji pemahamanmu.`,
    });
  }

  return recommendations.slice(0, 4); // Return max 4 recommendations
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, courseId, progress, preferences, context } = body;

    // Validate required fields
    if (!userId || progress === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, progress' },
        { status: 400 }
      );
    }

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Generate recommendations
    const recommendations = generateRecommendations({
      userId,
      courseId,
      progress,
      preferences,
      context,
    });

    return NextResponse.json({
      recommendations,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating recommendations:', error);
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    );
  }
}

// To integrate with a real AI service:
// 1. Install AI SDK: npm install openai @anthropic-ai/sdk
// 2. Set up environment variables for API keys
// 3. Replace generateRecommendations with actual AI calls:
//
// import OpenAI from 'openai';
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
//
// const completion = await openai.chat.completions.create({
//   model: "gpt-4",
//   messages: [
//     { role: "system", content: "You are a learning recommendation AI..." },
//     { role: "user", content: `Generate recommendations for: ${JSON.stringify(params)}` }
//   ],
// });
