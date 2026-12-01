import {
  Anchor,
  BedDouble,
  Camera,
  Compass,
  Fish,
  Footprints,
  Plane,
  Sailboat,
  Sun,
  Trees,
  Utensils,
  Waves
} from 'lucide-react';
import { HighlightIconId } from '../data/islands';

export function HighlightIcon({ icon, className = 'h-4 w-4' }: { icon: HighlightIconId; className?: string }) {
  switch (icon) {
    case 'waves':
      return <Waves className={className} strokeWidth={1.6} />;
    case 'compass':
      return <Compass className={className} strokeWidth={1.6} />;
    case 'anchor':
      return <Anchor className={className} strokeWidth={1.6} />;
    case 'trees':
      return <Trees className={className} strokeWidth={1.6} />;
    case 'utensils':
      return <Utensils className={className} strokeWidth={1.6} />;
    case 'plane':
      return <Plane className={className} strokeWidth={1.6} />;
    case 'sun':
      return <Sun className={className} strokeWidth={1.6} />;
    case 'fish':
      return <Fish className={className} strokeWidth={1.6} />;
    case 'bed':
      return <BedDouble className={className} strokeWidth={1.6} />;
    case 'camera':
      return <Camera className={className} strokeWidth={1.6} />;
    case 'sailboat':
      return <Sailboat className={className} strokeWidth={1.6} />;
    case 'footprints':
      return <Footprints className={className} strokeWidth={1.6} />;
  }
}
