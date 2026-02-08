import { Either } from "../either"

export type IpIdRange = {
  lowerIp: number
  upperIp: number
  countryCode: string
  countryName: string
  city: string
}

export interface IpIdRepository {
  create(data: IpIdRange): Promise<Either<never, void>>
  getRangeByIpId(ipId: number): Promise<Either<never,IpIdRange | null>>
}