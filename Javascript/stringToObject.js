// stringToObject("a.b.c", "someValue");
// output -> {a: {b: {c: "someValue"}}}

function stringToObject(str, value) {
  const keys = str.split(".");
  const result = {};
  let currentObj = result;

  keys.forEach((s, i) => {
    currentObj = keys.length - 1 === i ? value : {};
    currentObj[s] = currentObj;
    currentObj = currentObj[s];
  });
  return result;
}

// console.log(stringToObject("a.b.c", "hello"));

function debounce(fn, delay) {
  let timeOut = null;
  return function (...args) {
    if (timeOut) clearTimeout(timeOut);
    timeOut = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, delay) {
  let running = false;
  return function (...args) {
    if (!running) {
      fn.apply(this, args);
      running = true;
      setTimeout(() => (running = false), delay);
    }
  };
}

const debouncedFunction = debounce((...args) => {
  console.log("Logged", args);
}, 1000);

const throttleedFunction = debounce((...args) => {
  console.log("Logged: Th", args);
}, 1000);

// throttleedFunction(3);

setTimeout(() => {
  throttleedFunction(1);
}, 500);

setTimeout(() => {
  throttleedFunction(2);
}, 800);

useEffect(() => {
  if (!searchKey) return;
  let timeOut = null;

  timeOut = setTimeout(() => {
    console.log("function to be called.");
  }, 1000);

  return () => clearTimeout(timeOut);
}, [searchKey]);

useEffect(() => {
  if (!searchKey) return;
  let running = useRef(false);
  if (!running.current) {
    console.log("function throttled called");
    running.current = true;
    setTimeout(() => (running.current = false), 1000);
  }
}, [searchKey]);
