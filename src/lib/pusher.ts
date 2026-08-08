import PusherServer from "pusher"
import Pusher from "pusher-js"

declare global {
  var pusherServer: PusherServer | undefined;
  var pusherClient: Pusher | undefined;
}
