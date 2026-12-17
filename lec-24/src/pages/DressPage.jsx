import { SECTIONS } from "../data";
import BookingList from "../components/BookingList";

export default function DressPage(props) {
  return <BookingList section={SECTIONS[1]} {...props} />;
}