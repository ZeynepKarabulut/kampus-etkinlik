import "dotenv/config";
import "./config/db.js";
import app from "./app.js";

if (!process.env.JWT_SECRET) {
    console.error("FATAL ERROR: JWT_SECRET is not defined.");
    process.exit(1);
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API çalışıyor: http://localhost:${PORT}`);
});