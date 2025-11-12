import { NextRequest, NextResponse } from 'next/server';
import { mockLeaderboard } from '@/lib/mockData';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'all';

    // Validate period
    if (!['daily', 'weekly', 'all'].includes(period)) {
      return NextResponse.json(
        { error: 'Invalid period. Must be: daily, weekly, or all' },
        { status: 400 }
      );
    }

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    // In production, filter by actual time periods
    // For now, return mock data with slight variations
    let entries = [...mockLeaderboard];

    if (period === 'daily') {
      // Simulate daily leaderboard with slightly different scores
      entries = entries.map((entry) => ({
        ...entry,
        score: Math.floor(entry.score * 0.1), // Daily scores are lower
      }));
    } else if (period === 'weekly') {
      // Simulate weekly leaderboard
      entries = entries.map((entry) => ({
        ...entry,
        score: Math.floor(entry.score * 0.4), // Weekly scores are moderate
      }));
    }

    return NextResponse.json({ entries });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}
