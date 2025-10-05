function fib(n) {
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  // return fib(n-1) + fib(n-2);
  let seq = [0, 1];
  for (let i = 3; i <= n; i++) {
    seq = seq.concat(seq.at(-1) + seq.at(-2));
  }
  return seq;
}

// console.log(fib(5));

function fibRec(n) {
  console.log("This was printed recursively");

  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const sequence = fibRec(n - 1);
  return sequence.concat(sequence.at(-1) + sequence.at(-2));
}

// console.log(fibRec(8));
