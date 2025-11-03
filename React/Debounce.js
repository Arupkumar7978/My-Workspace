// import { useState } from "react";

// React.useEffect(() => {
//   if (!input) return;

//   const timeId = setTimeout(() => {
//     console.log("API called.");
//   }, 500);

//   return () => clearTimeout(timeId);
// }, [input]);

// const flagRef = React.useRef(false);

// React.useEffect(() => {
//   const isRunning = flagRef.current;
//   let timeId;
//   if (!isRunning) {
//     console.log("Call the function");
//     flagRef.current = true;
//     timeId = setTimeout(() => {
//       flagRef.current = false;
//     }, 1000);
//   }
//   return () => clearTimeout(timeId);
// }, [input]);

// const ThemeProviderContext = React.createContext();

// const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState("LIGHT");

//   return (
//     <ThemeProviderContext.Provider value={{ theme, setTheme }}>
//       {children}
//     </ThemeProviderContext.Provider>
//   );
// };

// const useThemeContext = () => {
//   const context = React.useContext(ThemeProviderContext);

//   if (!context)
//     throw new Error("useThemeContext must be used within the ThemeProvider.");

//   return context;
// };

// export { useThemeContext, ThemeProvider };

function productOfNextTwo(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const next1 = arr[(i + 1) % arr.length];
    const next2 = arr[(i + 2) % arr.length];
    result.push(next1 * next2);
  }
  return result;
}

console.log(productOfNextTwo([3, 4, 5]));
