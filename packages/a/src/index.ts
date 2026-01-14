import { Options, add } from '@demo/b';

/**
 * Demo helper that proxies to `@demo/b`'s `add` implementation.
 */
export function demo(options: Options, c: number): number {
  return add(options, c);
}
