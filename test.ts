const ips = ['0.0.0.0.0', '256.1.1.1', '192.168.1', 'abc.def.ghi.jkl', '123.456.78.90', '...'];

const onlyNumbers = (value: string) => {
  return Number.isNaN(Number(value.replace('.', '')));
}

const onlyNumbersRegex = (value: string) => {
  return RegExp('^[0-9]+$').test(value.replace(/\./g, ''));
}

console.time('ipTest');
for (let i = 0; i < 10000; i++) {
  const randomIndex = Math.floor(i / ips.length);
  const ip = ips[randomIndex] || ips[0];
  const o = onlyNumbersRegex(ip);
}
console.timeEnd('ipTest');