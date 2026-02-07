export class IpNotFoundError extends Error {
  constructor(ip: string) {
    super(`The IP address "${ip}" is not found.`);
    this.name = 'IpNotFoundError';
  }
}
