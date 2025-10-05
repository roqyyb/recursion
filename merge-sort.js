function merge(arrA, arrB, arrC) {
  let i = 0,
    j = 0,
    k = 0;

  const lengthA = arrA.length - 1;
  const lengthB = arrB.length - 1;

  while (i <= lengthA && j <= lengthB) {
    if (arrA[i] < arrB[j]) {
      arrC[k++] = arrA[i++];
    } else {
      arrC[k++] = arrB[j++];
    }
  }

  while (i <= lengthA) {
    arrC[k++] = arrA[i++];
  }

  while (j <= lengthB) {
    arrC[k++] = arrB[j++];
  }

  return arrC;
}

// const unsortedArray = [14, 7, 3, 12, 9, 11, 6, 2];
const unsortedArray = [105, 79, 100, 110];

function mergeSort(array) {
  if (array.length >= 2) {
    const mid = Math.floor(array.length / 2);
    const lowHalf = array.slice(0, mid);
    const highHalf = array.slice(mid);

    mergeSort(lowHalf);
    mergeSort(highHalf);
    merge(lowHalf, highHalf, array);
  }

  return array;
}

console.log(mergeSort(unsortedArray));
// console.log(unsortedArray);
