import assert from 'node:assert';
import { beforeEach, describe, it, mock } from 'node:test';
import { GetGeographicLocationByIpService } from '../src/get-geographic-location-by-ip.service.ts';
import { InvalidIpAddressError } from '../src/errors/invalid-ip-address.error.ts';
import { validateIp } from '../src/validate-ip.ts';
import { IpNotFoundError } from '../src/errors/ip-not-found.error.ts';

describe('GetGeographicLocationByIpService', () => {
  let systemUnderTest: GetGeographicLocationByIpService;

  beforeEach(() => {
    systemUnderTest = new GetGeographicLocationByIpService();
  });

  it('should return error when ip is invalid', async () => {
    const result = await systemUnderTest.execute({ ip: 'invalid-ip' });
    assert.ok(result.isLeft(), 'it should be a Left');
    assert.ok(result.value instanceof InvalidIpAddressError, 'it should be an InvalidIpAddressError');
  });

  it('should return ip not found error when ip is not found', async () => {
    const result = await systemUnderTest.execute({ ip: '255.255.255.255' });
    assert.ok(result.isLeft(), 'it should be a Left');
    assert.ok(result.value instanceof IpNotFoundError, 'it should be an IpNotFoundError');
  })
});

