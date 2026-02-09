import assert from 'node:assert';
import { beforeEach, describe, it, mock } from 'node:test';
import { GetGeographicLocationByIpService } from '../src/get-geographic-location-by-ip.service.ts';
import { InvalidIpAddressError } from '../src/errors/invalid-ip-address.error.ts';
import { IpNotFoundError } from '../src/errors/ip-not-found.error.ts';
import { IpIdRepository } from '../src/interfaces/ip-id-repository.ts';
import { right } from '../src/either.ts';

describe('GetGeographicLocationByIpService', () => {
  let systemUnderTest: GetGeographicLocationByIpService;
  let ipIdRepository: IpIdRepository
  beforeEach(() => {
    ipIdRepository = {
      create: (_data) => right(undefined),
      getRangeByIpId: (_ipId) => right(null),
    }

    systemUnderTest = new GetGeographicLocationByIpService(ipIdRepository);
  });

  it('should return error when ip is invalid', () => {
    const result = systemUnderTest.execute({ ip: 'invalid-ip' });
    assert.ok(result.isLeft(), 'it should be a Left');
    assert.ok(result.value instanceof InvalidIpAddressError, 'it should be an InvalidIpAddressError');
  });

  it('should return ip not found error when ip is not found', () => {
    const result = systemUnderTest.execute({ ip: '255.255.255.255' });
    assert.ok(result.isLeft(), 'it should be a Left');
    assert.ok(result.value instanceof IpNotFoundError, 'it should be an IpNotFoundError');
  })

  it('should return location data when ip is found', () => {
    const dbResult = {
      lowerIp: 1,
      upperIp: 999999,
      countryCode: "BR",
      countryName: "Brazil",
      city: "São Paulo",
    }
    mock.method(ipIdRepository, 'getRangeByIpId', () => right(dbResult));

    const result = systemUnderTest.execute({ ip: '1.0.0.1' });

    assert.ok(result.isRight(), 'it should be a Right');
    assert.deepEqual(
      result.value,
      {
        country: "Brazil",
        countryCode: "BR",
        city: "São Paulo",
      },
      'it should be the expected dbResult');
  })
});

