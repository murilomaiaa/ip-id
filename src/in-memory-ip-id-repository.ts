import { Either, right } from "./either";
import { IpIdRange, IpIdRepository } from "./interfaces/ip-id-repository";

export class InMemoryIpIdRepository implements IpIdRepository {
  private constructor() {}
  private static instance: InMemoryIpIdRepository | null = null;

  static getInstance() {
    if (!this.instance) {
      this.instance = new InMemoryIpIdRepository();
    }
    return this.instance;
  }

  private data: IpIdRange[] = []

  async create(data: IpIdRange): Promise<Either<never, void>> {
    this.data.push(data);
    return right(undefined)
  }

  async getRangeByIpId(ipId: number): Promise<Either<never, IpIdRange | null>> {
    const result = this.data.find(d => d.lowerIp <= ipId && ipId <= d.upperIp) || null;
    return right(result);
  }
}