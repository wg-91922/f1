import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

// ================= DATA =================

const teams = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 4, name: "Ferrari", base: "Maranello, Italy" },
  { id: 5, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 6, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 7, name: "Alfa Romeo Racing", base: "Hinwil, Switzerland" },
  { id: 8, name: "AlphaTauri", base: "Faenza, Italy" },
  { id: 9, name: "Williams", base: "Grove, United Kingdom" },
  { id: 10, name: "Haas", base: "Kannapolis, United States" },
];

let drivers = [
  { id: 1, name: "Max Verstappen", teamId: 3 },
  { id: 2, name: "Lewis Hamilton", teamId: 4 },
  { id: 3, name: "Lando Norris", teamId: 1 },
];

// ================= TEAMS =================

server.get("/teams", async () => {
  return { teams };
});

server.get("/teams/:id", async (request, reply) => {
  const { id } = request.params as { id: string };

  const team = teams.find((t) => t.id === Number(id));

  if (!team) {
    return reply.code(404).send({ message: "Team not found" });
  }

  return { team };
});

// ================= DRIVERS =================

server.get("/drivers", async () => {
  return { drivers };
});

server.get("/drivers/:id", async (request, reply) => {
  const { id } = request.params as { id: string };

  const driver = drivers.find((d) => d.id === Number(id));

  if (!driver) {
    return reply.code(404).send({ message: "Driver not found" });
  }

  return { driver };
});

// SEARCH
server.get("/drivers/search", async (request) => {
  const { name } = request.query as { name?: string };

  if (!name) {
    return { error: "Send ?name=" };
  }

  const result = drivers.filter((d) =>
    d.name.toLowerCase().includes(name.toLowerCase())
  );

  return { result };
});

// FULL INFO
server.get("/drivers-full", async () => {
  const result = drivers.map((driver) => {
    const team = teams.find((t) => t.id === driver.teamId);

    return {
      ...driver,
      team,
    };
  });

  return { result };
});

// ================= CREATE =================

server.post("/drivers", async (request, reply) => {
  const { name, teamId } = request.body as {
    name: string;
    teamId: number;
  };

  if (!name || !teamId) {
    return reply.code(400).send({ message: "Invalid data" });
  }

  const newDriver = {
    id: Date.now(),
    name,
    teamId,
  };

  drivers.push(newDriver);

  return reply.code(201).send(newDriver);
});

// ================= UPDATE =================

server.put("/drivers/:id", async (request, reply) => {
  const { id } = request.params as { id: string };
  const { name, teamId } = request.body as {
    name?: string;
    teamId?: number;
  };

  const driver = drivers.find((d) => d.id === Number(id));

  if (!driver) {
    return reply.code(404).send({ message: "Driver not found" });
  }

  if (name) driver.name = name;
  if (teamId) driver.teamId = teamId;

  return { message: "Driver updated", driver };
});

// ================= DELETE =================

server.delete("/drivers/:id", async (request, reply) => {
  const { id } = request.params as { id: string };

  const index = drivers.findIndex((d) => d.id === Number(id));

  if (index === -1) {
    return reply.code(404).send({ message: "Driver not found" });
  }

  const deleted = drivers.splice(index, 1);

  return { message: "Driver deleted", deleted };
});

// ================= SERVER =================

server.listen({ port: 3333 }, () => {
  console.log("Server running on port 3333 🚀");
});