import React from "react";
import { FiLock } from "react-icons/fi";

// The one lock sign for Premium features, used wherever something is locked
const PremiumLock = ({ size = 14 }) => (
  <FiLock size={size} className="shrink-0 text-yellow-500" aria-hidden="true" />
);

export default PremiumLock;
