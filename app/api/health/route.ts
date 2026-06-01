/**
 * Health Check Endpoint
 * Used by Kubernetes liveness probes and load balancers to verify service health
 */

export async function GET() {
  return Response.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
}
