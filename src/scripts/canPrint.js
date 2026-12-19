const canPrint = (p, limit, capacity) => {
  let day = 1;
  let sum = 0;
  for(i=0; i< p.length; i++) {
    let current = p[i];
    if(current > capacity )  return false;
    sum += current;
    if(sum > capacity) {
      day++;
      sum = current;
    }
  }

  console.log(day);
  return limit>=day;

}