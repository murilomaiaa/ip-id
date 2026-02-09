import { Either, left, right } from "./either.ts";
import { InvalidIpAddressError } from "./errors/invalid-ip-address.error.ts";
import { IpNotFoundError } from "./errors/ip-not-found.error.ts";
import { validateIp } from "./validate-ip.ts";
import { ipToID } from "./ip-calculator.ts";
import { IpIdRepository } from "./interfaces/ip-id-repository.ts";

type ExecuteDto = {
  ip: string;
}

type ExecuteResponse = {
  country: string;
  countryCode: string;
  city: string;
}

export class GetGeographicLocationByIpService {
  constructor(
    private readonly ipIdRepository: IpIdRepository,
  ) { }

  execute({ ip }: ExecuteDto): Either<
    InvalidIpAddressError | IpNotFoundError,
    ExecuteResponse
  > {
    try {
    const isValidIp = validateIp(ip);
    if (!isValidIp) {
      return left(new InvalidIpAddressError(ip));
    }

    const ipId = ipToID(ip)
    const ipIdResult = this.ipIdRepository.getRangeByIpId(ipId);
    if (ipIdResult.isRight() && ipIdResult.value) {
      const value = ipIdResult.value;
      return right({
        city: value.city,
        country: value.countryName,
        countryCode: value.countryCode
      });
    }

    return left(new IpNotFoundError(ip));
    } catch (error) {
      // In production it would be a left(ServerError) handled as 500
      return left(new IpNotFoundError(ip));
    }
  }
}