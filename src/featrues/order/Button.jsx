import { Link } from "react-router-dom";

function Button({ children, disabled, to, type, onClick, oon }) {
  const base =
    "mt-1 rounded-full text-sm bg-yellow-400 font-semibold uppercase tracking-widest text-stone-800 transition-all duration-200 hover:bg-yellow-300  focus:bg-yellow-300 focus:outline-none focus:ring-yellow-300 focus:ring-offset-2 active:bg-green-500 disabled:cursor-not-allowed disabled:bg-yellow-500  ";
  const styles = {
    primary: base + " px-4 py-3 md:px-6 md:py-4",
    small: base + " text-xs py-2 px-3 md:px-5 md:py-2.5",
    secondery:
      "mt-2 focus:text-stone-800 text-sm rounded-full bg-transparent border-2 border-stone-300 py-1 px-2 text-sm font-semibold uppercase tracking-widest text-stone-700 transition-all duration-200  hover:text-md  hover:bg-stone-300  focus:outline-none focus:ring-stone-200     focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-yellow-500 px-4 py-2.5  md:px-3 md:py-3.5 ",
    round: base + "text-sm py-1 px-2.5 md:px-3.5 md:py-2",
  };
  if (oon) {
    //
    return <div className=""></div>;
  }
  if (to) {
    return (
      <Link className={styles[type]} to={to}>
        {children}
      </Link>
    );
  }
  if (onClick)
    return (
      <button disabled={disabled} onClick={onClick} className={styles[type]}>
        {children}
      </button>
    );
  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
}

export default Button;
