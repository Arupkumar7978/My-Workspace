const promise1 = new Promise((resolve, reject) => {
  setTimeout(resolve, 1000, "WORKING ");
});

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("HELLO-2");
  }, 500);
});

function myAll(promiseArray) {
  const result = [];
  return new Promise((resolve, reject) => {
    promiseArray.forEach((promise) => {
      Promise.resolve(promise)
        .then((res) => {
          result.push(res);
          if (result.length === promiseArray.length) resolve(result);
        })
        .catch(reject);
    });
  });
}

function race(promiseArray) {
  return new Promise((resolve, reject) => {
    promiseArray.forEach((promise) => {
      Promise.resolve(promise).then(resolve).catch(reject);
    });
  });
}

race([promise1, promise2])
  .then((res) => console.log("RES:", res))
  .catch((err) => console.log("ERROR:", err));
