function deepClone(obj) {
  const newObj = {};
  if (typeof obj !== "object" || obj === null) return obj;

  if (Array.isArray(obj)) {
    return obj.map((key) => deepClone(key));
  }

  if (obj instanceof Map) return new Map(obj);
  if (obj instanceof Set) return new Set(obj);

  if (obj instanceof Date) return new Date(obj.getTime());

  Object.keys(obj).forEach((key) => {
    newObj[key] = deepClone(obj[key]);
  });

  return newObj;
}

const proto = {
  name: "Arup",
  salary: "1 LAKH",
  address: { city: "HYD", pin: 500033 },
  skills: ["React.js", "Java", "JavaScript"],
};

const obj1 = Object.create(proto);

const obj2 = Object.assign({}, proto);

const obj3 = deepClone(proto);

obj2.address.newProp = "Added TRUE !";

console.log("PARENT :", proto.address);
console.log("OBJECT 1 :", obj1.address);
console.log("OBJECT 2 :", obj2.address);
console.log("OBJECT 3 :", obj3.address);
