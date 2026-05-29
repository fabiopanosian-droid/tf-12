import fs from "fs";
import path from "path";

export default function LogMiddleware(request, response, next) {
    const log = `[${new Date().toISOString()}] ${request.method} :: ${request.originalUrl}`;
    const logsDir = path.resolve(process.cwd(), "storage", "logs");
    const logFile = path.join(logsDir, "log.txt");

    console.log(log);

    try {
        fs.mkdirSync(logsDir, { recursive: true });
        fs.appendFileSync(logFile, `${log}\n`);
    } catch (error) {
        console.error(error);
    }

    next();
}
