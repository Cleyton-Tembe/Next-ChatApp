import { User, USERS } from "@/db/dummy";
import { ScrollArea } from "../ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { LogOut } from "lucide-react";
import useSound from "use-sound";
import { usePreference } from "@/store/usePreferences";
import { LogoutLink, useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { useSelectedUser } from "@/store/useSelectedUser";



interface SideBarProps {
  isCollapse: boolean;
  users: User[];
}


const SideBar = ({isCollapse, users}: SideBarProps) => {

    const {user} = useKindeBrowserClient()
    const {selectedUser, setSelectedUser} = useSelectedUser()
    const [playClickSound] = useSound("/sounds/mouse-click.mp3")
    const {soundEnable} = usePreference()
  

  return (
    <div className="group relative flex flex-col h-full gap-4 p-2 data-[collapsed=true]:p-2 max-h-full overflow-auto bg-background">
      {!isCollapse && (
        <div className="flex justify-between p-2 items-center">
          <div className="flex gap-2 items-center text-2xl">
            <p className="font-medium">Chats</p>
          </div>
        </div>
      )}

      <ScrollArea
        className={
          "gap-2 px-2 group-data-[collapsed=true]:justify-center group-data-[collapsed=true]:px-2"
        }
      >
        {users.map((user, idx) =>
          isCollapse ? (
            <TooltipProvider key={idx}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div key={idx} onClick={()=>{
                    console.log("Click")
                    setSelectedUser(user)
                    soundEnable && playClickSound()
                    }}>
                    <Avatar key={idx} className="my-1 flex justify-center items-center">
                      <AvatarImage
                        src={user.image || "/user-placeholder.png"}
                        alt="User Image"
                        className={"w-10 h-10"}
                      />

                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <span key={idx} className="sr-only">{user.name}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent
                  side="right"
                  className="flex items-center gap-4"
                >
                  {user.name}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : (
            <Button
              key={idx}
              className={cn(
                "w-full justify-start gap-4 my-1",
                selectedUser?.email === user.email &&
                  "dark:bg-muted dark:text-white dark:hover:bg-muted dark:hover:text-white shrink",
              )}
              variant={"grey"}
              size={"xl"}
              onClick={()=> {
                setSelectedUser(user)
                soundEnable && playClickSound()}}
            >
              <Avatar key={idx} className="flex justify-center items-center">
                <AvatarImage
                  src={user.image || "/user-placeholder.png"}
                  alt={"User image"}
                  className="w-10 h-10"
                />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <div key={idx+1} className="flex flex-col max-w-28">
                <span>{user.name}</span>
              </div>
            </Button>
          ),
        )}
      </ScrollArea>

      <div className="mt-auto">
        <div className="flex justify-between items-center gap-2 md:px-6 py-2">
          {!isCollapse && (
            <div className="hidden md:flex gap-2 items-center ">
              <Avatar className="flex justify-center items-center">
                <AvatarImage
                  src={"/user-placeholder.png"}
                  alt="avatar"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 border-2 border-white rounded-full"
                />
              </Avatar>
              <p className="font-bold">{`${user?.given_name} ${user?.family_name}`  || ""}</p>
            </div>
          )}
          <div className="flex">

            <LogoutLink>
              <LogOut size={22} cursor={"pointer"} />
            </LogoutLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SideBar