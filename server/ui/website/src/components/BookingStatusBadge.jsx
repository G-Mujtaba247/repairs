import React from 'react';
import Badge from './ui/Badge';
import { getBookingStatusMeta } from '../resources/designSystem';

const BookingStatusBadge = ({ status }) => {
  const info = getBookingStatusMeta(status);
  return <Badge variant={info.variant}>{info.label}</Badge>;
};

export default React.memo(BookingStatusBadge);
