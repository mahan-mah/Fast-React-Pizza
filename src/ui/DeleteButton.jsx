import { useDispatch } from "react-redux";
import Button from "../featrues/order/Button";
import { deleteItem } from "../featrues/cart/cartSlice";

function DeleteButton({ pizzaId }) {
  const dispatch = useDispatch();
  return (
    <Button type={"small"} onClick={() => dispatch(deleteItem(pizzaId))}>
      delete
    </Button>
  );
}

export default DeleteButton;
