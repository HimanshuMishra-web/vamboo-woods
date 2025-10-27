import { NextRequest, NextResponse } from 'next/server';
import { migrate, rollback, list } from '@/lib/migrations';

export async function POST(request: NextRequest) {
  try {
    const { action, migrationName } = await request.json().catch(() => ({}));
    
    switch (action) {
      case 'up':
      case 'migrate':
        await migrate();
        return NextResponse.json({ 
          success: true, 
          message: 'Migrations completed successfully' 
        });
        
      case 'down':
      case 'rollback':
        if (!migrationName) {
          return NextResponse.json(
            { success: false, error: 'Migration name required for rollback' },
            { status: 400 }
          );
        }
        await rollback(migrationName);
        return NextResponse.json({ 
          success: true, 
          message: `Migration ${migrationName} rolled back successfully` 
        });
        
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action. Use "up" or "down"' },
          { status: 400 }
        );
    }
  } catch (error: any) {
    console.error('Migration API error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Migration failed' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // List migrations status
    const output: string[] = [];
    const originalLog = console.log;
    console.log = (...args: any[]) => {
      output.push(args.join(' '));
    };
    
    await list();
    
    console.log = originalLog;
    
    return NextResponse.json({ 
      success: true, 
      output: output.join('\n') 
    });
  } catch (error: any) {
    console.error('Migration list error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to list migrations' },
      { status: 500 }
    );
  }
}

