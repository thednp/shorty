/**
 * Returns a throttled version of a function that invokes it at most once
 * per `wait` milliseconds.
 *
 * The first call is invoked immediately and the last call within the
 * throttling window is invoked when the window ends.
 *
 * @param fn the function to throttle
 * @param wait the minimum delay in milliseconds between calls
 * @returns the throttled function
 */
export const throttle = <A extends unknown[]>(
  fn: (...args: A) => void,
  wait: number,
): ((...args: A) => void) => {
  let last = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pendingArgs: A | undefined;

  return (...args: A): void => {
    const remaining = wait - (Date.now() - last);
    pendingArgs = args;

    if (remaining <= 0) {
      last = Date.now();
      pendingArgs = undefined;
      fn(...args);
    } else if (timer === undefined) {
      timer = setTimeout(() => {
        const trailingArgs = pendingArgs as A;

        last = Date.now();
        timer = undefined;
        pendingArgs = undefined;
        fn(...trailingArgs);
      }, remaining);
    }
  };
};
