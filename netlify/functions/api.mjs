import { getStore } from "@netlify/blobs";

const store = getStore("cena-ano-nuevo");
const KEY = "family-board";
const empty = { proposals: [], votes: [] };
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
const clean = (value, max = 100) => String(value ?? "").trim().replace(/\s+/g, " ").slice(0, max);

export default async (request) => {
  try {
    const state = (await store.get(KEY, { type: "json" })) ?? empty;
    if (request.method === "GET") return json(state);
    if (request.method !== "POST") return json({ error: "Método no permitido." }, 405);
    const body = await request.json();

    if (body.action === "propose") {
      const person = clean(body.person, 50);
      const meals = [...new Set((Array.isArray(body.meals) ? body.meals : []).map((x) => clean(x, 90)).filter(Boolean))].slice(0, 2);
      const drinks = clean(body.drinks, 100);
      const dessert = clean(body.dessert, 100);
      const extra = clean(body.extra, 120);
      if (!person || meals.length !== 2) return json({ error: "Escribe tu nombre y dos propuestas de comida." }, 400);
      const proposal = { id: crypto.randomUUID(), person, meals, drinks, dessert, extra, createdAt: new Date().toISOString() };
      state.proposals.unshift(proposal);
      await store.setJSON(KEY, state);
      return json(state, 201);
    }

    if (body.action === "vote") {
      const person = clean(body.person, 50);
      const proposalId = clean(body.proposalId, 50);
      const mealIndex = Number(body.mealIndex);
      const proposal = state.proposals.find((item) => item.id === proposalId);
      if (!person || !proposal || ![0, 1].includes(mealIndex)) return json({ error: "No se pudo registrar ese voto." }, 400);
      state.votes = state.votes.filter((vote) => vote.person.toLocaleLowerCase() !== person.toLocaleLowerCase());
      state.votes.push({ person, proposalId, mealIndex });
      await store.setJSON(KEY, state);
      return json(state);
    }

    return json({ error: "Acción desconocida." }, 400);
  } catch {
    return json({ error: "No se pudo guardar. Intenta de nuevo." }, 500);
  }
};
