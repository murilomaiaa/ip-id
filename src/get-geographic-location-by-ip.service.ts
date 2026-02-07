import { createReadStream } from "node:fs";
import { Either, left } from "./either.ts";
import { InvalidIpAddressError } from "./errors/invalid-ip-address.error.ts";
import { IpNotFoundError } from "./errors/ip-not-found.error.ts";
import { validateIp } from "./validate-ip.ts";

type ExecuteDto = {
  ip: string;
}

export class GetGeographicLocationByIpService {
  async execute({ ip }: ExecuteDto): Promise<Either<InvalidIpAddressError, never>> {
    const isValidIp = validateIp(ip);
    if (!isValidIp) {
      return left(new InvalidIpAddressError(ip));
    }

    return left(new IpNotFoundError(ip));
  }
}