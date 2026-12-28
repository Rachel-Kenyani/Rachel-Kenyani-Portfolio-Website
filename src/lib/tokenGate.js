export function createTokenGate() {
  let token;
  let waiting = [];

  return {
    settle(value) {
      token = value;
      waiting.forEach((resolve) => resolve(value));
      waiting = [];
    },
    reset() {
      token = undefined;
    },
    cancel() {
      token = undefined;
      waiting.forEach((resolve) => resolve(null));
      waiting = [];
    },
    wait(limitMs) {
      if (token !== undefined) {
        return Promise.resolve(token);
      }
      return new Promise((resolve) => {
        const limit = setTimeout(() => resolve(""), limitMs);
        waiting.push((value) => {
          clearTimeout(limit);
          resolve(value);
        });
      });
    },
  };
}
