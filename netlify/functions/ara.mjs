import { ara } from '../../sunucu.mjs';
export default async (req) => ara(req);
export const config = { path: '/api/ara' };
