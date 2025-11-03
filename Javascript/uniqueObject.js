function getUnquieObjects(objArr) {
  const unique = [];
  const seen = new Set();

  objArr.forEach((obj) => {
    const name = obj["name"];
    if (!seen.has(name)) {
      unique.push(obj);
      seen.add(name);
    }
  });
  return unique;
}

console.log(
  getUnquieObjects([
    { name: "sai" },
    { name: "Nang" },
    { name: "sai" },
    { name: "Nang" },
    { name: "111111" },
  ])
);
