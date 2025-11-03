// Input: path = "/home/user/Documents/../Pictures"

function simplyfiPath(path) {
  const parts = path.split("/");
  const stack = [];

  for (let part of parts) {
    if (part === "." || !part.length) continue;
    if (part === "..") {
      if (stack.length) stack.pop();
    } else {
      stack.push(part);
    }
  }
  return "/" + stack.join("/");
}

console.log(simplyfiPath(simplyfiPath("/home/user/Documents/../Pictures")));
console.log(simplyfiPath(simplyfiPath("/home/")));
console.log(simplyfiPath(simplyfiPath("/home//foo/")));
console.log(simplyfiPath(simplyfiPath("/../")));
console.log(simplyfiPath(simplyfiPath("/.../a/../b/c/../d/./")));
