import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { getProductByName } from "../store/slices/productsSlice";
import { useDispatch, useSelector } from "react-redux";
import _ from "lodash";
const SearchBar = () => {
  const [query, setQuery] = useState("");
  const { product, loading } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  useEffect(() => {
    console.log("Updated products:", product);
  }, [product]);
  const handleSearch = () => {
    console.log("Searching for:", query);
    dispatch(getProductByName(query));
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };
  return (
    <div className="border-b border-b-white/35 text-white flex justify-center items-center">
      <input
        type="text"
        placeholder="Search Products..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        onKeyDown={handleKeyDown}
        className="outline-0 px-3 py-1 w-64 lg:w-90 bg-transparent"
      />

      <button onClick={handleSearch} className="px-2">
        <Search size={18} />
      </button>
    </div>
  );
};

export default SearchBar;
