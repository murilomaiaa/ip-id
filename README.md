In this file I will explain architectural decisions.

When starting application, we initialize app at `index.ts`, it only call method `start` from `server.ts`
When I start server I load data (`loadData()`):
  I used streams to improve memory efficient (read data in chunks)
  I saved data in `InMemoryIpIdRepository`. The file looks sorted. But since it's a huge file I couldn't verify if it is everything sorted so I sorted them.
  I wrapped the stream with a Promise to wait the entire file loading


`src/get-geographic-location-by-ip-.service.ts`
Receives an instance of `IpIdRepository` on constructor this allows SOLID dependency inversion principle and dependency injection that helps us to mock and change the behavior in tests.

The method execute receive the ip and return an `Either` this utility helps us to remove try/catch and keep code cleaner and with explicit errors

The service starts the execute method validating the ip.
Parse ip to id
Get the range by ip
Return value or not found

`src/in-memory-ip-id-repository.ts`
Implements `IpIdRepository`
Since data is sorted I decided to use binarySearch algorithm to improve performance.