export class InvalidIpAddressError extends Error {
  constructor(ip: string) {
    super(`The IP address "${ip}" is invalid.`);
    this.name = 'InvalidIpAddressError';
  }
}
