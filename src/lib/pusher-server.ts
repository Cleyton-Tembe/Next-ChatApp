"use server"

import PusherServer from "pusher";


export const pusherServer =
  global.pusherServer ||
  new PusherServer({
    appId: process.env.app_id!,
    key: process.env.key!,
    secret: process.env.secret!,
    cluster: process.env.cluster!,
  });