"use server";

import { redis } from "@/lib/db";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function checkAuthStatus() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) return { sucess: false };

  const userid = `user:${user.id}`;

  const existingUser = await redis.hgetall(userid);

  if (!existingUser || Object.keys(existingUser).length === 0) {
    const imgIsNull = user.picture?.includes("gravatar");
    const img = imgIsNull ? "" : user.picture;

    await redis.hset(userid, {
      id: user.id,
      email: user.email,
      name: `${user.given_name} ${user.family_name}`,
      image: img,
    });
  }

  return { success: true };
}
