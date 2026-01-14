export interface Options {
  a: number;
  b: number;
}

export function add(options: Options, c: number): number {
  return options.a + options.b + c;
}