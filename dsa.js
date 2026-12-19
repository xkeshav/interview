const s = "cbaebabacd";
const p = "abc";

const freq  = new Map([a,1], [b,1], [c,1]);


for(i = 0; i < p.lenth; i++) {
	const e = a[i];
	if(freq.has(e)) {
		freq.set(e, freq.get(e)+1);
	} else {
		freq.set(e, 1);
	}
}

const k = p.length;

const windowFrew = new Map();

for (let i = 0; i < k; i++) {
    const e = s[i];

    if (windowFreq.has(e)) {
        windowFreq.set(e, windowFreq.get(e) + 1);
    } else {
        windowFreq.set(e, 1);
    }
}



let isMatch = true;

for( let [k,v] of freq.enries()) {
	if(windowFreq.get(k) !== v) {
		isMatch = false;
		break;
	}
}

const r = [];

if(isMatch) {
	result.push(i)
}