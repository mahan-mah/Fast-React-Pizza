import { useDispatch, useSelector } from "react-redux";

function Username() {
  const username = useSelector((state) => state.user.username);
  console.log(username);
  const dispatch = useDispatch();
  if (!username) return null;
  return (
    <div className="hidden text-sm font-semibold md:block">{username}</div>
  );
}

export default Username;
