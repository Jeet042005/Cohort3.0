import connectDB from "./src/config/db.js";
import app from "./src/app.js";

await connectDB();

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
