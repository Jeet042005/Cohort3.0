const app = require("./src/app");
const dotenv = require("dotenv");

dotenv.config();

const PORT = process.env.PORT || 3000;

console.log("Port", PORT);

app.listen(3000, () => {
  console.log(`Server is running on port ${PORT}`);
});
