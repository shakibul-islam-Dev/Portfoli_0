export const dynamic = "force-dynamic";

let visits = 0;

export function GET() {
  return Response.json({ count: visits });
}

export function POST() {
  visits += 1;
  return Response.json({ count: visits });
}
