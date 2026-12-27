import React from 'react';
import {
  Camera,
  Gamepad2,
  Laptop,
  Printer,
  Refrigerator,
  Smartphone,
  Tablet,
  Tv,
  Watch,
  Wrench,
} from 'lucide-react';

const iconMap = {
  mobile: Smartphone,
  laptop: Laptop,
  tablet: Tablet,
  appliances: Refrigerator,
  gaming: Gamepad2,
  'tv-audio': Tv,
  wearables: Watch,
  cameras: Camera,
  networking: Printer,
  tools: Wrench,
};

const CategoryIcon = ({ categoryId, className = 'h-6 w-6', ...props }) => {
  const Icon = iconMap[categoryId] || Wrench;
  return <Icon className={className} aria-hidden="true" {...props} />;
};

export default React.memo(CategoryIcon);
