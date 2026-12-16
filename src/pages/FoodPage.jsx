import { SECTIONS } from "../data";
import BookingList from "../components/BookingList";

export default function FoodPage(props) {
  return <BookingList section={SECTIONS[2]} {...props} />;
}