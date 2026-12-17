"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/** Sends one menu_view event when /menu is opened. */
export function MenuView() {
  useEffect(() => {
    track("menu_view");
  }, []);
  return null;
}
