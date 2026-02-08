import { Either, right } from "./either";
import { IpIdRange, IpIdRepository } from "./interfaces/ip-id-repository";

export class InMemoryIpIdRepository implements IpIdRepository {
  private data: IpIdRange[]
  private static instance: InMemoryIpIdRepository | null = null;

  private constructor() {
    this.data = [];
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new InMemoryIpIdRepository();
    }
    return this.instance;
  }

  create(data: IpIdRange): Either<never, void> {
    this.data.push(data);
    return right(undefined)
  }

  sortData() {
    this.data.sort((a, b) => a.lowerIp - b.lowerIp);
  }

  private binarySearch(targetIpId: number) {
    let left = 0;
    let right = this.data.length - 1;

    while (left <= right) {
      // Calculate the middle index and use Math.floor to ensure it's an integer
      let mid = Math.floor((left + right) / 2);

      // Check if the target is the middle element
      if (this.data[mid].lowerIp <= targetIpId && targetIpId <= this.data[mid].upperIp) {
        return this.data[mid]; // Target found, return the data
      }

      // If the target is greater than the middle element, ignore the left half
      if (this.data[mid].lowerIp < targetIpId) {
        left = mid + 1;
      }
      // If the target is less than the middle element, ignore the right half
      else {
        right = mid - 1;
      }
    }

    return null;
  }

  getRangeByIpId(ipId: number): Either<never, IpIdRange | null> {
    const result = this.binarySearch(ipId);
    return right(result);
  }
}