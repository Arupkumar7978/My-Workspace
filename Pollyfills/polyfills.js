function myAll(promiseArray) {
  const result = [];
  let completed = 0;
  return new Promise((resolve, reject) => {
    promiseArray.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((res) => {
          result[index] = res;
          completed++;
          if (completed === promiseArray.length) resolve(result);
        })
        .catch((err) => reject(err));
    });
  });
}

function myAllSettled(promiseArray) {
  const result = [];
  let completed = 0;

  return new Promise((resolve, reject) => {
    promiseArray.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((res) => {
          result[index] = { result: res, status: "fulfilled" };
        })
        .catch((err) => {
          result[index] = { error: err, status: "rejected" };
        })
        .finally(() => {
          completed++;
          if (completed === promiseArray.length) resolve(result);
        });
    });
  });
}

function myAny(promiseArray) {
  let errorCount = 0;
  let rejections = [];
  if (!promiseArray.length) throw new AggregateError([]);

  return new Promise((resolve, reject) => {
    promiseArray.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(resolve)
        .catch((err) => {
          rejections[index] = err;
          errorCount++;
          if (errorCount === promiseArray.length)
            throw new AggregateError(rejections, "All promises were rejected");
        });
    });
  });
}

function myRace(promiseArray) {
  let isSettled = false;
  return new Promise((resolve, reject) => {
    for (let p of promiseArray) {
      console.log("Invoked::", p);

      Promise.resolve(p)
        .then((res) => {
          if (!isSettled) {
            isSettled = true;
            resolve(res);
          }
        })
        .catch((err) => {
          if (!isSettled) {
            isSettled = true;
            reject(err);
          }
        });
    }
  });
}

// const promise1 = new Promise((resolve, reject) =>
//   setTimeout(reject, 1000, "Resolved-1")
// );
// const promise2 = new Promise((resolve, reject) =>
//   setTimeout(reject, 200, "Resolved-2")
// );
// const promise3 = new Promise((resolve, reject) =>
//   setTimeout(reject, 500, "Rejected-3")
// );

// myAll([promise1, promise2, promise3])
//   .then(console.log)
//   .catch((err) => console.log("ERROR", err));

// myAllSettled([promise1, promise2, promise3]).then(console.log);
// myAny([promise1, promise2, promise3])
//   .then(console.log)
//   .catch((err) => console.log("ERROR:: ANY", err));

// myRace([promise1, promise2, promise3])
//   .then(console.log)
//   .catch((err) => console.log("ERROR:: RACE", err));

// const p1 = Promise.resolve("Resolve direct call");
const p1Resolve = new Promise((resolve, reject) => {
  setTimeout(resolve, 1000, "I got selected");
});
const p2Reject = new Promise((resolve, reject) => {
  setTimeout(reject, 2000, "I got rejected");
});

myRace([p1Resolve, p2Reject])
  .then(console.log)
  .catch((err) => console.log("ERROR2:: RACE", err));
