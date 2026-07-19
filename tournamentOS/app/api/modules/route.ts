import { NextRequest, NextResponse } from 'next/server';
import { ModuleFactory } from '@/modules';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const limit = parseInt(searchParams.get('limit') || '50');

    let modules = ModuleFactory.getAllModules();

    if (category) {
      modules = modules.filter(m => m.category === category);
    }

    modules = modules.slice(0, limit);

    return NextResponse.json({
      total: ModuleFactory.getModuleCount(),
      returned: modules.length,
      modules,
      categories: ModuleFactory.getCategories(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch modules' },
      { status: 500 }
    );
  }
}
