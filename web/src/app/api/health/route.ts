export function GET() {
    return Response.json({
        ok: true,
        service: "sanctus-api",
        time: new Date().toISOString(),
    });
}
