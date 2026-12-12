const sumFor = (...args) => {
  let total = 0;
  for (let i = 0; i < args.length; i++) total += args[i];
  return total;
};

const sumForOf = (...args) => {
  let total = 0;
  for (const value of args) total += value;
  return total;
};

const sumWhile = (...args) => {
  let total = 0;
  let i = 0;
  while (i < args.length) total += args[i++];
  return total;
};

const sumDoWhile = (...args) => {
  let total = 0;
  let i = 0;
  do {
    total += args[i] || 0;
    i++;
  } while (i < args.length);
  return total;
};

const sumReduce = (...args) =>
  args.reduce((total, value) => total + value, 0);
