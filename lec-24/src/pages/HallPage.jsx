import { SECTIONS } from "../data";
import BookingList from "../components/BookingList";

export default function HallPage(props) {
  return <BookingList section={SECTIONS[0]} {...props} />;
}