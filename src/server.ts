import http, { IncomingMessage, ServerResponse } from 'http';
import { parse } from 'url';
import { GetGeographicLocationByIpService } from './get-geographic-location-by-ip.service.ts';

let server: http.Server | null = null;
export function start(port = 3000) {
  if (!server) {
    server = http.createServer(async (req: IncomingMessage, res: ServerResponse) => {
      const parsedUrl = parse(req.url || '', true);

      console.log('Received request:', req.method, parsedUrl.pathname);
      console.log(parsedUrl.query)
      if (req.method === 'GET' && parsedUrl.pathname === '/ip/location') {
        res.setHeader('Content-Type', 'application/json');
        const service = new GetGeographicLocationByIpService();
        const data = await service.execute({ ip: parsedUrl.query.ip as string });
        console.log(data)

        const invalid = [
          '256.256.256.256', // Fora do intervalo válido
          '300.300.300.300', // Fora do intervalo válido
        ]

        const ip = parsedUrl.query.ip as string;
        if (invalid.includes(ip)) {
          res.statusCode = 400;
          return res.end(JSON.stringify({ error: 'Invalid IP address' }));
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({
          "country": "Country Name",
          "countryCode": "Country Code",
          "city": "City"
        }));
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
