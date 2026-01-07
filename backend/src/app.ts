import Fastify from "fastify"
import cors from "@fastify/cors"
import { bufferParser, DATA_LIMIT } from "./utils/base.utils.ts";
import { IMGParser, PDFParser } from "./utils/parser.utils.ts"

const app = Fastify({ logger: true });

app.register(cors, {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
});

app.addContentTypeParser(/^image\/([\w-]+);?/, bufferParser(DATA_LIMIT));
app.addContentTypeParser('application/pdf', bufferParser(DATA_LIMIT));

app.post('/parser/image', async (req, res) => {
    try {
        console.log(req.headers);
        const buffer = req.body as Buffer;

        if (!buffer || buffer.length === 0)
            return res.status(400).send("No image data found...");

        return res.send((await IMGParser.parser(buffer)).text);

    } catch (error) {
        req.log.error({ error }, "Error while parsing image file");
        return res.status(500).send("Unable to process image...");
    }
});

app.post('/create/pdf', async (req, res) => {
    try {
        const data = req.body as Buffer;
        
        if (!data || data.length === 0)
            return res.status(400).send("No pdf document found...");

        const endOfSlice = data.byteOffset + data.byteLength;
        const arrayBuffer = data.buffer.slice(data.byteOffset, endOfSlice);
    
        return res.send(await PDFParser.create(arrayBuffer as ArrayBuffer));

    } catch (error) {
        req.log.error({ error }, "Error while creating pdf document");
        return res.status(500).send("Unable to create pdf document...");
    }
});

app.get<{Querystring: {page?: string}}>('/parser/pdf', async (req, res) => {
    try {
        const page = parseInt(req.query.page ?? '1', 10);

        if (isNaN(page) || page <= 0) {
          return res.status(400).send({ error: 'Invalid page number' });
        }

        const text = await PDFParser.parser(page);
        return res.send(text ?? '');

    } catch (error) {
        req.log.error({ error }, "Error parsing pdf document");
        return res.status(500).send("Unable to process pdf...");
    }
});

app.addHook('onClose', async () => {
    await IMGParser.terminate();
    await PDFParser.terminate();
});

app.listen({ port: 3000 }, (err, addr) => {
    if (err) { app.log.error(err); process.exit(1); }
    app.log.info(`server listening on ${addr}`);
});

