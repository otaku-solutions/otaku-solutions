import { NextRequest, NextResponse } from 'next/server';
import { captureDesign, CaptureOptions } from '@/lib/playwright';

interface RequestBody {
  url: string;
  viewport?: { width: number; height: number };
  fullPage?: boolean;
  timeout?: number;
  waitForSelector?: string;
  includeScreenshot?: boolean;
}

export async function POST(request: NextRequest) {
  try {
    const body: RequestBody = await request.json();

    if (!body.url) {
      return NextResponse.json(
        { success: false, error: 'URL is required' },
        { status: 400 }
      );
    }

    // Validate URL format
    try {
      new URL(body.url);
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    const options: CaptureOptions = {
      url: body.url,
      viewport: body.viewport,
      fullPage: body.fullPage,
      timeout: body.timeout,
      waitForSelector: body.waitForSelector,
    };

    const result = await captureDesign(options);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }

    // Option to exclude screenshot from response (for smaller payloads)
    if (body.includeScreenshot === false && result.data) {
      const { screenshot: _screenshot, ...dataWithoutScreenshot } = result.data;
      return NextResponse.json({
        success: true,
        data: dataWithoutScreenshot,
      });
    }

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json(
      { success: false, error: 'URL parameter is required' },
      { status: 400 }
    );
  }

  try {
    new URL(url);
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid URL format' },
      { status: 400 }
    );
  }

  const options: CaptureOptions = {
    url,
    viewport: {
      width: parseInt(searchParams.get('width') || '1440'),
      height: parseInt(searchParams.get('height') || '900'),
    },
    fullPage: searchParams.get('fullPage') !== 'false',
  };

  const result = await captureDesign(options);

  if (!result.success) {
    return NextResponse.json(
      { success: false, error: result.error },
      { status: 500 }
    );
  }

  return NextResponse.json(result);
}
