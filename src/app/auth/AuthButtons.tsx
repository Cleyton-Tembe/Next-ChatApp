"use client"

import { Button } from "@/components/ui/button";
import { LoginLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs";
import { useState } from "react";

const AuthButtons = () => {

  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="flex gap-3 flex-1 md:flex-row flex-col relative z-50">
      <RegisterLink className="flex-1">
        <Button
          className="w-full"
          disabled={isLoading}
          variant={"outline"}
          onClick={() => setIsLoading(true)}
        >
          Sign Up
        </Button>
      </RegisterLink>
      <LoginLink className="flex-1">
        <Button
          className="w-full"
          disabled={isLoading}
          variant={"default"}
          onClick={() => setIsLoading(true)}
        >
          Login
        </Button>
      </LoginLink>
    </div>
  );
};

export default AuthButtons;
