import { useSelector } from "react-redux";
import CreateUser from "../featrues/user/CreateUser";
import Button from "../featrues/order/Button";
function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <div className="my-8 px-4 text-center sm:my-16">
      <h1 className="mb-8 text-xl font-semibold md:text-3xl">
        The best pizza.
        <br />
        <span className="text-yellow-500">
          Straight out of the oven, straight to you.
        </span>
      </h1>
      {!username ? (
        <CreateUser />
      ) : (
        <Button type={"primary"} to={"/menu"}>
          Continue ordering, {username}
        </Button>
      )}
    </div>
  );
}

export default Home;
