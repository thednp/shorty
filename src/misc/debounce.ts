type DebouncedFunction<A extends unknown[]> = ((...args: A) => void) & {
  cancel: () => void;
};

/**
 * Returns a debounced version of a function that delays invoking it until
 * after `wait` milliseconds have elapsed since the last call.
 *
 * @param fn the function to debounce
 * @param wait the delay in milliseconds
 * @param immediate when `true`, invokes the function on the leading edge
 * @returns the debounced function
 */
export const debounce = <A extends unknown[]>(
  fn: (...args: A) => void,
  wait: number,
  immediate = false,
): DebouncedFunction<A> => {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const debounced = (...args: A): void => {
    const callNow = immediate && timer === undefined;

    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      if (!immediate) fn(...args);
    }, wait);

    if (callNow) fn(...args);
  };

  debounced.cancel = (): void => {
    clearTimeout(timer);
    timer = undefined;
  };

  return debounced;
};
