const input = 'aaabac';

const pattern = 'abc';

const containPatterns = (str, pattern) => {
  const freq = {};
  let left = 0;
  for( let c of pattern) {
    freq[c] = (freq[c] || 0) + 1;
  }
  let required = pattern.length;

  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if(c in freq ) {
      if(freq[c] > 0) required--;
      freq[c]--;
    }
    
    if(i>=pattern.length-1) {
      if(required ===0) return true;

      const leftChar = str[left];
      if(leftChar in freq) {
        if(freq[leftChar]>=0) required++;
        freq[leftChar]++;
      }
      left++;
    }
    
  }
  return false;
}


