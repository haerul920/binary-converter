import { NextRequest, NextResponse } from 'next/server';
import { mockBadges } from '@/lib/mockData';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = params.id;

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Mock user profile
    const userProfile = {
      id: userId,
      name: 'User ' + userId.slice(-3),
      email: `user${userId.slice(-3)}@example.com`,
      avatarUrl: null,
      progress: {
        'js-fundamentals': 42,
        'react-mastery': 15,
        'typescript-pro': 8,
      },
      badges: mockBadges.filter((b) => b.earnedAt !== null),
      streak: 5,
      totalPoints: 1250,
    };

    return NextResponse.json(userProfile);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user profile' },
      { status: 500 }
    );
  }
}
