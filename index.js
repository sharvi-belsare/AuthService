import app from "./src/app/index.js";
import dotenv from "dotenv/config";

const myExpressApplication = app;
const port = process.env.PORT;

function createApplication() {
  try {
    myExpressApplication.listen(port, () => {
      console.log(`Server listening on ${port}`);
    });
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

function main() {
  createApplication();
}

main();
