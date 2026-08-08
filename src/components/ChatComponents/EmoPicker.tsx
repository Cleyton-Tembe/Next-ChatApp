"use client"

import { SmileIcon } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"



const EmoPicker = () => {
  
  return (
    <Popover>
        <PopoverTrigger>
            <SmileIcon className="h-5 w-5 text-muted-foreground hover:text-foreground transition" />
        </PopoverTrigger>
        <PopoverContent className="w-full">
          {/* <Picker data /> */}
        </PopoverContent>
    </Popover>
  )
}

export default EmoPicker