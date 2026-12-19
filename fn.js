const throttle = (fn, delay) => {
  // 1. Shared variables: created once when throttle() is called
  let timer = null; // Stores the active timer ID
  let lastArgs = null; // Stores latest function arguments
  let lastThis = null; // Stores latest calling context
  let hasPending = false; // Tracks whether another call arrived

  return function (...args) {
    lastArgs = args;
    lastThis = this;

    if (timer === null) {
      fn.apply(lastThis, lastArgs);

      hasPending = false;

      timer = setTimeout(() => {
        if (hasPending) {
          fn.apply(lastThis, lastArgs);
          hasPending = false;
        }
        timer = null;
      }, delay);
    } else {
      hasPending = true;
    }
  };
};
