import express from "express";
import cors from "cors";
import todosRouter from "./routes/todos.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todosRouter);

app.listen(5000, () => {
  console.log("Server started on http://localhost:5000");
});
