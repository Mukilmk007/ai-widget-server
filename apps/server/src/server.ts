import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import agentRoutes from "./routes/agent.routes";
import chatRoutes from "./routes/chat.routes";
import uploadRoutes from "./routes/upload.routes";


const app = express();


// Middleware first
app.use(cors());
app.use(express.json());


// Routes after middleware
app.use("/api/agents", agentRoutes);

app.use("/api/chat", chatRoutes);

app.use(
  "/uploads",
  express.static("uploads")
);
app.use(
  "/api/upload",
  uploadRoutes
);


app.get("/widget.js", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../widget.js")
  );
});


app.get("/health", (req, res) => {

  res.json({
    status: "ok",
    service: "ai-chat-widget-server"
  });

});


const PORT = 4000;


app.listen(PORT, () => {

  console.log(
    `Server running on http://localhost:${PORT}`
  );

});
app.use(
 "/uploads",
 express.static("uploads")
);