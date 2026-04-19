import app from "./src/app.js";
import "dotenv/config";
import connectDB from "./src/common/utils/config/db.js";

const myExpressApplication = app;
const port = process.env.PORT;

const createApplication = async () => {
    try {
    await connectDB();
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
