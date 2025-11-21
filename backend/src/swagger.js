import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import path from "path";
import { fileURLToPath } from "url";

export default function swaggerDocs(app) {
  try {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const swaggerPath = path.join(__dirname, "../../swagger.yaml");
    const swaggerDocument = YAML.load(swaggerPath);
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  } catch (err) {
    console.warn("Swagger not loaded:", err.message);
  }
}
