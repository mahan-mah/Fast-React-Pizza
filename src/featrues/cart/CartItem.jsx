import { useDispatch, useSelector } from "react-redux";
import { formatCurrency } from "../../uilities/helpers";
import Button from "../order/Button";
import { deleteItem, getCurrentQuantityById } from "./cartSlice";
import DeleteButton from "../../ui/DeleteButton";
import UpdateItemQuantity from "./UpdateItemQuantity";
function CartItem({ item }) {
  console.log(item);
  const { pizzaId, name, quantity, totalPrice } = item;
  const dispatch = useDispatch();
  const currentQuantity = useSelector(getCurrentQuantityById(pizzaId));

  console.log(quantity);
  return (
    <li className="items-center py-3 sm:flex sm:justify-between">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className="flex items-center justify-between gap-6">
        <p className="text-sm font-bold">{formatCurrency(totalPrice)}</p>
        <UpdateItemQuantity id={pizzaId} currentQuantity={currentQuantity} />
        <DeleteButton pizzaId={pizzaId} />
      </div>
    </li>
  );
}

export default CartItem;
