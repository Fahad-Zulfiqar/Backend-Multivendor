import express, { type Express } from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import rootRouter from "./routes/index.js";
import { DBconn } from "./prisma/client.js";
import errorHandler, { notFound } from "./utils/errorHandler.js";
import cors from "cors";

dotenv.config({ path: ".env" });

const app: Express = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/v1", rootRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, async () => {
  await DBconn()
    .then(() => {
      console.log(`Database connected`);
      console.log(`Server listening on port ${PORT}`);
    })
    .catch((err: any) => {
      console.log("Error during db coonection");
    });
});
