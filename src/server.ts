import http, { IncomingMessage, ServerResponse } from 'http';
import { parse } from 'url';
import { GetGeographicLocationByIpService } from './get-geographic-location-by-ip.service.ts';
import { createReadStream } from 'fs';
import { join } from 'path';
import { InMemoryIpIdRepository } from './in-memory-ip-id-repository.ts';

let server: http.Server | null = null;
const ipIdRepository = InMemoryIpIdRepository.getInstance()

const loadData = async () => {
  const filePath = join(process.cwd(), 'data.CSV');
  const readStream = createReadStream(filePath, { encoding: 'utf-8' });
  console.time('readStream created')
  await new Promise(resolve => {
    readStream.on('data', (c) => {
      const chunk = typeof c === 'string' ? c : c.toString();
      const lines = chunk.split('\n');
      for (const line of lines) {
        if (!line) continue;
        const [lowerIpString, upperIpString, countryCodeQuote, countryNameQuote, cityQuote] = line.split(',');
        const lowerIp = Number(lowerIpString?.replaceAll(`"`, ""));
        const upperIp = Number(upperIpString?.replaceAll(`"`, ""));
        const countryCode = countryCodeQuote?.replaceAll(`"`, "");
        const countryName = countryNameQuote?.replaceAll(`"`, "");
        const city = cityQuote?.replaceAll(`"`, "");

        ipIdRepository.create({
          city, countryCode, countryName, lowerIp, upperIp
        })
      }
    });
    readStream.on('end', () => {
      console.log('end of file reached')
      return resolve(null);
    })
  })

  ipIdRepository.sortData()
  console.timeEnd('readStream created')
}

export async function start(port = 3000) {
  await loadData();
  if (!server) {
    server = http.createServer(async (req: IncomingMessage, res: ServerResponse) => {
      res.setHeader('Content-Type', 'application/json');
      const parsedUrl = parse(req.url || '', true);

      // console.log('Received request:', req.method, parsedUrl.pathname);
      // console.log(parsedUrl.query)
      if (req.method === 'GET' && parsedUrl.pathname === '/ip/location') {
        res.setHeader('Content-Type', 'application/json');

        const service = new GetGeographicLocationByIpService(ipIdRepository);
        const data = await service.execute({ ip: parsedUrl.query.ip as string });
        console.log(data)

        if (data.isLeft()) {
          res.statusCode = 400;
          // return res.end(JSON.stringify({ error: 'Invalid IP address' }));
        } else {
          res.statusCode = 200;
        }
        return res.end(JSON.stringify(data.value));
      }

      // Default 404 response
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Not Found' }));
    });
  }

  server.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
  });
}

export function stop() {
  if (server) {
    server.close();
  }
  server = null;
}
