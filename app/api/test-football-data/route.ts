import { getMatches, getLiveMatches, getCompetitionMatches } from '@/lib/api/football-data';

export async function GET() {
  try {
    // Test 1: Get today's matches
    const today = new Date().toISOString().split('T')[0];
    const todayMatches = await getMatches({
      dateFrom: today,
      dateTo: today,
    });

    // Test 2: Get live matches
    const liveMatches = await getLiveMatches();

    // Test 3: Get Premier League matches (PL)
    const plMatches = await getCompetitionMatches('PL', {
      limit: 5,
    });

    return Response.json({
      success: true,
      apiKey: process.env.FOOTBALL_DATA_API_KEY ? '✓ Configured' : '✗ Missing',
      tests: {
        todayMatches: {
          count: todayMatches.length,
          sample: todayMatches.slice(0, 2),
        },
        liveMatches: {
          count: liveMatches.length,
          sample: liveMatches.slice(0, 2),
        },
        premierLeagueMatches: {
          count: plMatches.length,
          sample: plMatches.slice(0, 2),
        },
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
