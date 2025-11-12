import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, quizId, questionId, choiceId } = body;

    // Validate required fields
    if (!userId || !quizId || !questionId || !choiceId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Simulate checking answer
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Mock response - in production, check against stored correct answers
    const isCorrect = Math.random() > 0.3; // 70% chance of being correct

    return NextResponse.json({
      correct: isCorrect,
      explanation: isCorrect
        ? 'Jawaban kamu benar! Lanjutkan ke pertanyaan berikutnya.'
        : 'Jawaban kurang tepat. Coba pelajari materi ini lagi untuk pemahaman yang lebih baik.',
    });
  } catch (error) {
    console.error('Error submitting quiz answer:', error);
    return NextResponse.json(
      { error: 'Failed to submit answer' },
      { status: 500 }
    );
  }
}
