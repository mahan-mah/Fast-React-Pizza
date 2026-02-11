import { Link } from "react-router-dom";
import SearchOrder from "../featrues/order/SearchOrder";
import Username from "../featrues/user/Username";

function Header() {
  return (
    <header className="flex flex-col items-center justify-between border-b border-stone-200 bg-yellow-400 px-4 py-4 uppercase sm:flex-row sm:px-6">
      <Link to="/" className="tracking-widest">
        Fast React Pizza Co.
      </Link>
      <SearchOrder />
      <Username />
    </header>
  );
}

export default Header;
