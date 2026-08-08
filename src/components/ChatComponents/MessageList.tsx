import { messages, USERS } from "@/db/dummy"
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion"
import { Avatar, AvatarImage } from "../ui/avatar";
import Image from "next/image";
import { useSelectedUser } from "@/store/useSelectedUser";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { useQuery } from "@tanstack/react-query";
import { getMessages } from "@/actions/message-actions";
import { useEffect, useRef } from "react";
import MessageSkeleton from "../SkeletonComponents/MessageSkeleton";


const MessageList = () => {

    const messageContainerRef = useRef<HTMLDivElement | null>(null)
    const {selectedUser} = useSelectedUser()
    const {user: currentUser, isLoading: isUserLoading} = useKindeBrowserClient()

    const { data: messages, isLoading} = useQuery({
      queryKey: ["messages", selectedUser?.id],
      queryFn: async () => {
        if(selectedUser && currentUser) {
          return await getMessages(selectedUser.id, currentUser.id)
        }
      },
      enabled: !!selectedUser && !!currentUser && !isUserLoading
    })

    useEffect(()=> {
      if(messageContainerRef.current) {
        messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight
      }
    }, [messages])

  return (


    <div ref={messageContainerRef} className="w-full overflow-y-auto overflow-x-hidden h-full flex flex-col">
      <AnimatePresence>
        {!isLoading && messages?.map((message, idx) => (
          <motion.div
            key={idx}
            layout
            initial={{ opacity: 0, scale: 1, y: 50, x: 0 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 1, y: 1, x: 0 }}
            transition={{
                opacity: {
                    duration:0.1,
                },
                layout:{
                    type:"spring",
                    bounce:0.3,
                    duration: messages.indexOf(message)*0.5 + 0.2,
                },
            }}

            style={{
                originX:0.5,
                originY:0.5,
            }}

            className={cn("flex flex-col gap-2 p-4 whitespace-pre-wrap",
                message.senderId === currentUser?.id ? "items-end" : "items-start",
            )}
          >
            <div className="flex gap-3 items-center">
                {message.senderId === selectedUser?.id && (
                    <Avatar className="flex justify-center items-center">
                        <AvatarImage src={selectedUser?.image || "/user-placeholder.png"}
                            className={"border-2 border-white rounded-full"}
                            alt="User Image"
                        />
                    </Avatar>
                )}
                {message.messageType === "text" ? (
                    <span className="bg-accent p-3 rounded-md max-w-xs">{message.content}</span>
                ):
                (<Image objectFit="cover" width={300} height={300} src={message.content} alt="Message Image"
                className="border p-2 rounded h-40 md:h-52"/>)}
            </div>
          </motion.div>
        ))}

        {isLoading && <MessageSkeleton />}
      </AnimatePresence>
    </div>
  );
}

export default MessageList