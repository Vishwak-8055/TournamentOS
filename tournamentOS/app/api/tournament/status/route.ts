import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const status = {
      tournament: {
        id: 'olympics-2024',
        name: 'Olympics 2024',
        location: 'Tokyo',
        status: 'active',
        startDate: '2024-07-26',
        endDate: '2024-08-11',
      },
      systems: {
        uptime: 99.97,
        totalRequests: 1250000,
        avgLatency: 12,
        activeConnections: 45000,
      },
      operations: {
        stadiums: 98,
        spectators: 2450000,
        personnel: 45000,
        vehicles: 12000,
      },
      modules: {
        active: 50,
        healthy: 50,
        errors: 0,
      },
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(status, {
      headers: {
        'Cache-Control': 'public, s-maxage=10, stale-while-revalidate=59',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch tournament status' },
      { status: 500 }
    );
  }
}
