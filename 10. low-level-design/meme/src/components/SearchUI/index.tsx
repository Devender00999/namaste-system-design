import { useEffect, useState } from "react";

const SearchUI = () => {
   const [query, setQuery] = useState("");
   const [results, setResults] = useState<string[]>([]);
   const [showResults, setShowResults] = useState(false);
   const [cache, setCache] = useState<Record<string, string[]>>({});

   const fetchData = async (q: string) => {
      if (q.length > 0) {
         if (cache[q]) {
            setResults(cache[q]);
         } else {
            const data = await (await fetch("https://www.google.com/complete/search?client=firefox&q=" + q)).json();
            setResults(data[1]);
            setCache((prev) => ({ ...prev, [q]: data[1] }));
         }
         setShowResults(true);
      }

      if (q.length == 0) {
         setResults([]);
      }
   };

   useEffect(() => {
      const timerId = setTimeout(() => {
         fetchData(query);
      }, 200);

      return () => {
         clearTimeout(timerId);
      };
   }, [query]);

   return (
      <div className="w-full h-full flex justify-center items-center flex-col gap-10">
         <p className="text-8xl">Google</p>
         <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`border border-black p-2 w-96 rounded-xl ${results.length > 0 ? "rounded-b-none" : ""}`}
            type="text"
            onFocus={() => setShowResults(true)}
            onBlur={() => setShowResults(false)}
         />
         {results.length > 0 && showResults && (
            <ul className="border border-black w-96 border-t-0 rounded-t-none rounded-xl">
               {results.map((item) => (
                  <li className="hover:bg-gray-300 cursor-pointer px-3 py-1 " key={item}>
                     {item}
                  </li>
               ))}
            </ul>
         )}
      </div>
   );
};

export default SearchUI;
