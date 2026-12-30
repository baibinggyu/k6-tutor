import { plan, setup, catalog, checkout } from './mix.js';

export { setup, catalog, checkout };
export const options = plan(2, 10);
