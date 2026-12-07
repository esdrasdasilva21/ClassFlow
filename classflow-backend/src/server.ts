
import "dotenv/config";

import app from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`ClassFlow API disponível na porta ${PORT}.`);
});
