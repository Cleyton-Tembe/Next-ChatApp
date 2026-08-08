"use client"

import Pusher from "pusher-js";


export const pusherClient =
  global.pusherClient ||
  new Pusher(process.env.key!, { cluster: "ap1" });