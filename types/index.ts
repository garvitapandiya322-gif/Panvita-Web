// types/index.ts
// Use relative imports — @/ aliases fail at ts-node runtime without extra config.
// The Next.js app bundler resolves these fine; ts-node needs relative paths.
export type { IVehicle } from '../models/Vehicle'
export type { IReview } from '../models/Review'
export type { IUser } from '../models/User'
export type { IBlog } from '../models/Blog'
export type { IRangeReport } from '../models/RangeReport'
export type { ISubsidyDatabase } from '../models/SubsidyDatabase'
export type { IPriceAlert } from '../models/PriceAlert'
