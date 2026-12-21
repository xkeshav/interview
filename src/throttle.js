const leadingTrailingThrottle = (fn, delay) => {
	let timer = null;
	let lastArgs = null;
	let lastThis = null;
	let hasPending = false;

	return function (...args) {
		lastThis = this;
		lastArgs = args;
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

// time based approach
const timeThrottle = (fn, delay) => {
	let lastCallAt = 0;
	return function (...args) {
		let now = Date.now();
		if (now - lastCallAt >= delay) {
			lastCallAt = now;
			fn.apply(this, args);
		}
	};
};

// boolean based approach

const booleanThrottle = (fn, delay) => {
	let called = false;
	return (...args) => {
		if (called) return;
		fn(...args);
		called = true;
		setTimeout(() => {
			called = false;
		}, delay);
	};
};
