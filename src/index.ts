import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { participantsRoute } from "./router/participants.js";
import { eventsRoute } from "./router/events.js";

const app = new Hono();

//dua buah endpoint yang masing2 root endpoint nya kita memiliki 5 query CRUD
app.route("/events", eventsRoute);
app.route("/participants", participantsRoute);

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
