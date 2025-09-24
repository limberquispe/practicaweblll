function miFuncion(numeros) {
  return {
    mayor: Math.max(...numeros),
    menor: Math.min(...numeros)
  };
}

let obj = miFuncion([3, 1, 5, 4, 2]);
console.log(obj); // { mayor: 5, menor: 1 }
