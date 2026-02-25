export const retry = async (
  fn: () => Promise<void>,
  opts: { attempts: number; delay: number },
) => {
  let lastError: unknown;
  for (let i = 1; i <= opts.attempts; i++) {
    try {
      await fn();
      return;
    } catch (error) {
      lastError = error;
      const delay = opts.delay * 2 ** (i - 1);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  throw lastError;
};
