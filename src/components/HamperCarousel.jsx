import { hampers } from '../data/hampers';
import HamperCard from './HamperCard';

export default function HamperCarousel() {
  return (
    <div className="scroll-container w-full h-screen">
      {hampers.map((hamper) => (
        <HamperCard key={hamper.id} hamper={hamper} />
      ))}
    </div>
  );
}
