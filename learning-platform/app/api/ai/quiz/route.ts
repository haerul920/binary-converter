import { NextRequest, NextResponse } from 'next/server';

// Mock quiz generation
// In production, replace with AI-powered quiz generation
function generateQuiz(params: {
  userId: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
}) {
  const { topic, difficulty } = params;

  const quizTemplates = {
    easy: [
      {
        text: `Apa definisi dasar dari ${topic}?`,
        choices: [
          { id: 'a', text: 'Pilihan A - Definisi yang benar' },
          { id: 'b', text: 'Pilihan B - Definisi yang salah' },
          { id: 'c', text: 'Pilihan C - Definisi yang salah' },
          { id: 'd', text: 'Pilihan D - Definisi yang salah' },
        ],
        correctChoiceId: 'a',
      },
      {
        text: `Manakah contoh penggunaan ${topic} yang benar?`,
        choices: [
          { id: 'a', text: 'Contoh yang salah' },
          { id: 'b', text: 'Contoh yang benar' },
          { id: 'c', text: 'Contoh yang salah' },
          { id: 'd', text: 'Contoh yang salah' },
        ],
        correctChoiceId: 'b',
      },
    ],
    medium: [
      {
        text: `Bagaimana cara mengimplementasikan ${topic} dengan efisien?`,
        choices: [
          { id: 'a', text: 'Menggunakan pendekatan A' },
          { id: 'b', text: 'Menggunakan pendekatan B' },
          { id: 'c', text: 'Menggunakan pendekatan C (optimal)' },
          { id: 'd', text: 'Menggunakan pendekatan D' },
        ],
        correctChoiceId: 'c',
      },
      {
        text: `Apa perbedaan utama antara ${topic} dan konsep terkait?`,
        choices: [
          { id: 'a', text: 'Perbedaan A' },
          { id: 'b', text: 'Perbedaan B (benar)' },
          { id: 'c', text: 'Perbedaan C' },
          { id: 'd', text: 'Tidak ada perbedaan' },
        ],
        correctChoiceId: 'b',
      },
    ],
    hard: [
      {
        text: `Dalam skenario kompleks, bagaimana ${topic} berinteraksi dengan sistem lain?`,
        choices: [
          { id: 'a', text: 'Interaksi melalui mekanisme A' },
          { id: 'b', text: 'Interaksi melalui mekanisme B' },
          { id: 'c', text: 'Interaksi melalui mekanisme C' },
          { id: 'd', text: 'Interaksi melalui mekanisme D (advanced)' },
        ],
        correctChoiceId: 'd',
      },
      {
        text: `Apa trade-off utama saat mengoptimasi ${topic}?`,
        choices: [
          { id: 'a', text: 'Memory vs Speed (benar)' },
          { id: 'b', text: 'Tidak ada trade-off' },
          { id: 'c', text: 'Hanya memory' },
          { id: 'd', text: 'Hanya speed' },
        ],
        correctChoiceId: 'a',
      },
    ],
  };

  const templates = quizTemplates[difficulty];
  const questions = templates.map((template, index) => ({
    id: `q_${Date.now()}_${index}`,
    text: template.text,
    choices: template.choices,
    correctChoiceId: template.correctChoiceId,
    timeLimitSec: difficulty === 'easy' ? 30 : difficulty === 'medium' ? 45 : 60,
  }));

  return {
    quizId: `quiz_${Date.now()}`,
    questions,
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, topic, difficulty } = body;

    // Validate required fields
    if (!userId || !topic || !difficulty) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, topic, difficulty' },
        { status: 400 }
      );
    }

    // Validate difficulty
    if (!['easy', 'medium', 'hard'].includes(difficulty)) {
      return NextResponse.json(
        { error: 'Invalid difficulty. Must be: easy, medium, or hard' },
        { status: 400 }
      );
    }

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Generate quiz
    const quiz = generateQuiz({ userId, topic, difficulty });

    return NextResponse.json(quiz);
  } catch (error) {
    console.error('Error generating quiz:', error);
    return NextResponse.json(
      { error: 'Failed to generate quiz' },
      { status: 500 }
    );
  }
}

// To integrate with real AI:
// Use OpenAI or similar to generate contextual quiz questions:
//
// const completion = await openai.chat.completions.create({
//   model: "gpt-4",
//   messages: [
//     {
//       role: "system",
//       content: "Generate quiz questions in JSON format with multiple choice answers..."
//     },
//     {
//       role: "user",
//       content: `Topic: ${topic}, Difficulty: ${difficulty}`
//     }
//   ],
//   response_format: { type: "json_object" }
// });
