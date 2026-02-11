import { useDispatch } from "react-redux";
import Button from "../order/Button";
import {
  decreaseItemQuantity,
  increseItemQuantity,
  decreaseItemQuantityMenu,
} from "./cartSlice";

function UpdateItemQuantity({ id, currentQuantity }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-2 md:gap-3">
      <Button type={"round"} onClick={() => dispatch(increseItemQuantity(id))}>
        +
      </Button>
      <span className="text-sm font-semibold">{currentQuantity}</span>
      <Button type={"round"} onClick={() => dispatch(decreaseItemQuantity(id))}>
        -
      </Button>
    </div>
  );
}

export default UpdateItemQuantity;
