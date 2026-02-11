import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  }
  return (
    <form action="" onSubmit={handleSubmit}>
      <input
        placeholder="Search order ID#"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="my-2 w-72 flex-wrap rounded-full bg-yellow-100 px-4 py-2 pl-3 text-sm transition-all duration-300 placeholder:text-stone-400 focus:outline-none focus:ring focus:ring-yellow-500 focus:ring-opacity-50 sm:w-64 md:focus:w-72"
      />
    </form>
  );
}

export default SearchOrder;
