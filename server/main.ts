export default {
  async fetch(request: Request) {
    const url = new URL(request.url);

    const db = {
      California: ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
      Texas: ["Houston", "Dallas", "Austin", "San Antonio"],
      "New York": ["New York City", "Buffalo", "Rochester", "Syracuse"],
      Florida: ["Miami", "Tampa", "Orlando", "Jacksonville"],
      Illinois: ["Chicago", "Aurora", "Rockford", "Joliet"],
    };

    // API routes
    if (url.pathname === "/api/states" && request.method === "GET") {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      return new Response(JSON.stringify({ states: Object.keys(db) }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url.pathname === "/api/cities" && request.method === "GET") {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const state = url.searchParams.get("state")!;

      const cities = db[state] || [];

      return new Response(JSON.stringify({ cities }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response("Endpoint not found", {
      status: 404,
    });
  },
};
