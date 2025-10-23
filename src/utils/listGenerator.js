
export  function* listGenerator(arr) {
  for (const item of arr) {
    yield item;
  }
}

