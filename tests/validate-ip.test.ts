import assert from 'node:assert';
import { beforeEach, describe, it } from 'node:test';
import { GetGeographicLocationByIpService } from '../src/get-geographic-location-by-ip.service.ts';
import { InvalidIpAddressError } from '../src/errors/invalid-ip-address.error.ts';
import { validateIp } from '../src/validate-ip.ts';

describe('validateIp', () => {
  let systemUnderTest: typeof validateIp;

  beforeEach(() => {
    systemUnderTest = validateIp;
  });

  
  it('should return false when ip contains 3 segments', async () => {
    const result = systemUnderTest('0.0.0');
    assert.strictEqual(result, false, 'it should be false');
  });

  it('should return false when ip contains 5 segments', async () => {
    const result = systemUnderTest('0.0.0.0.0');
    assert.strictEqual(result, false, 'it should be false');
  });

  it('should return false when ip contains string', async () => {
    const result = systemUnderTest('0.0.0.0a');
    assert.strictEqual(result, false, 'it should be false');
  });

  it('should return false when ip segment is greater than 255', async () => {
    const result = systemUnderTest('256.0.0.0');
    assert.strictEqual(result, false, 'it should be false');
  });

    it('should return false when ip segment is negative', async () => {
      const result = systemUnderTest('-1.0.0.0');
      assert.strictEqual(result, false, 'it should be false');
    });

  it('should return false when ip segment has leading zero', async () => {
    const result = systemUnderTest('01.0.0.0');
    assert.strictEqual(result, false, 'it should be false');
  });

  it('should return false when ip segment is empty', async () => {
    const result = systemUnderTest('0..0.0');
    assert.strictEqual(result, false, 'it should be false');
  });

  it('should return true when ip is valid', async () => {
    const result = systemUnderTest('192.168.10.10');
    assert.strictEqual(result, true, 'it should be true');
  })
});

