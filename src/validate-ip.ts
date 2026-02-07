export function validateIp(ip: string): boolean {
  const segments = ip.split('.');
  if (segments.length !== 4) {
    return false;
  }

  for (const segment of segments) {
    if (segment.startsWith('0') && segment.length > 1) {
      return false;
    }

    if(segment === ''){
      return false;
    }

    const segmentNumber = Number(segment);
    if (Number.isNaN(segmentNumber) || segmentNumber < 0 || segmentNumber > 255) {
      return false;
    }
  }

  return true
}