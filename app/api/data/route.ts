import { NextResponse } from 'next/server';

interface DataResponse {
  message: string;
  timestamp: string;
  data: number[];
}

/**
 * Handles GET requests to the /api/data endpoint.
 * This function acts as your serverless backend logic.
 *
 * @param {Request} request - The incoming request object (not strictly needed for a simple GET).
 * @returns {NextResponse<DataResponse>} A JSON response object.
 */
export async function GET() {
  // --- This is where your backend logic (DB queries, external API calls) goes ---

  // Simulate fetching data
  await new Promise(resolve => setTimeout(resolve, 500)); 

  const mockData: DataResponse = {
    message: "Data successfully fetched from the backend API.",
    timestamp: new Date().toISOString(),
    data: [1, 5, 20, 100],
  };

  // Use NextResponse.json() to send a structured response
  return NextResponse.json(mockData, { status: 200 });
}

// Example of a POST handler (optional, but shows full API capability)
export async function POST(request: Request) {
    const body = await request.json();
    return NextResponse.json({
        received: body,
        status: "POST request processed."
    }, { status: 201 });
}