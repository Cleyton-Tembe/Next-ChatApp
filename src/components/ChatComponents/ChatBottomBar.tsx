import { AnimatePresence, motion } from "framer-motion";
import { CldUploadWidget, CloudinaryUploadWidgetInfo } from "next-cloudinary";
import { ImageIcon, Loader, SendHorizonalIcon, ThumbsUp,  } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { usePreference } from "@/store/usePreferences";
import useSound from "use-sound";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendMessageAction } from "@/actions/message-actions";
import { useSelectedUser } from "@/store/useSelectedUser";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import Image from "next/image";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { pusherClient } from "@/lib/pusher";
import { Message, messages } from "@/db/dummy";

const ChatBottomBar = () => {

  const queryClient = useQueryClient()
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const { selectedUser } = useSelectedUser();
  const [text, setText] = useState("");
  const [imgUrl, setImgUrl] = useState("")
  const { soundEnable } = usePreference();
  const {user: currentUser} = useKindeBrowserClient()
  const [playSound1] = useSound("/sounds/keystroke1.mp3");
  const [playSound2] = useSound("/sounds/keystroke2.mp3");
  const [playSound3] = useSound("/sounds/keystroke3.mp3");
  const [playSound4] = useSound("/sounds/keystroke4.mp3");

  const sounds = [playSound1, playSound2, playSound3, playSound4];

  const RandomSound = () => {
    const randomIdx = Math.floor(Math.random() * sounds.length);
    sounds[randomIdx]();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }

    if (e.key === "Enter" && e.shiftKey) {
      e.preventDefault();
      setText(text + "\n");
    }
  };

  const { mutate: sendMessages, isPending } = useMutation({
    mutationFn: sendMessageAction,
  });

  const handleSendMessage = () => {
    if (!text.trim()) return;

    sendMessages({
      content: text.trim(),
      messageType: "text",
      receiverId: String(selectedUser?.id),
    });

    setText('')
    textAreaRef.current?.focus()

  };


  useEffect(()=> {
    const channelName = `${currentUser}__${selectedUser?.id}`.split("__").sort().join("__");
    const channel = pusherClient?.subscribe(channelName);
    console.log("mounted")
    const HandleNewMessage = (data:{message: Message}) => {
      queryClient.setQueryData(["messages", selectedUser?.id,], (oldMessage:Message[]) => {
        console.log("data:", messages)
        return [...oldMessage, data.message]
      })
    }

    channel.bind("newMessage", HandleNewMessage);
    
    return () => {
      channel.unbind("newMessage", HandleNewMessage)
      pusherClient.unsubscribe(channelName)
    }
  }, [currentUser?.id, selectedUser?.id, queryClient])

  return (
    <div className="p-2 flex justify-between w-full items-center gap-2">
      {!text.trim() && (
        <CldUploadWidget
          signatureEndpoint={"/api/sign-cloudinary-params"}
          onSuccess={(result, { widget }) => {
            setImgUrl((result.info as CloudinaryUploadWidgetInfo).secure_url);
            widget.close();
          }}
        >
          {({ open }) => {
            return (
              <ImageIcon
                size={20}
                onClick={() => open()}
                className="cursor-pointer text-muted-foreground"
              />
            );
          }}
        </CldUploadWidget>
      )}

      <Dialog open={!!imgUrl}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Image Preview</DialogTitle>
          </DialogHeader>
          <div className="flex justify-center items-center relative h-96 w-full mx-auto">
            <Image
              src={imgUrl}
              alt="Image Preview"
              fill
              className="object-contain"
            />
          </div>

          <DialogFooter>
            <Button
              type="submit"
              onClick={() => {
                sendMessages({
                  content: imgUrl,
                  messageType: "image",
                  receiverId: selectedUser?.id || "",
                });
                setImgUrl("");
              }}
            >
              Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <AnimatePresence>
        <motion.div
          layout
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{
            opacity: { duration: 0.5 },
            layout: {
              type: "spring",
              bounce: 0.15,
            },
          }}
          className="w-full relative"
        >
          <Textarea
            ref={textAreaRef}
            autoComplete="off"
            placeholder="Aa"
            rows={1}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              soundEnable && RandomSound();
            }}
            onKeyDown={handleKeyDown}
            className="w-full px-6 py-3 border rounded-full outline-none resize-none overflow-hidden
                bg-input min-h-0"
          />
        </motion.div>

        {text.trim() ? (
          <Button
            className="h-9 w-9 dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted shrink-0"
            variant="ghost"
            size="icon"
            onClick={handleSendMessage}
          >
            <SendHorizonalIcon size={20} className="text-muted-foreground" />
          </Button>
        ) : (
          <Button
            className="h-9 w-9 dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white shrink-0"
            variant={"ghost"}
            size={"icon"}
          >
            {!isPending && (
              <ThumbsUp
                size={20}
                className="text-muted-foreground"
                onClick={() => {
                  sendMessages({
                    content: "👍",
                    messageType: "text",
                    receiverId: selectedUser?.id || "",
                  });
                }}
              />
            )}
            {isPending && <Loader size={20} className="animate-spin" />}
          </Button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatBottomBar;
