"use client";

import { MotionConfig } from "framer-motion";

// Respect the OS "reduce motion" setting: framer-motion skips transform and
// layout animations for those users (opacity fades still run).
const MotionProvider = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
