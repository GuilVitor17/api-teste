import { prisma } from "../config/prisma";
import { hashPassword, comparePassword } from "../utils/hash";
import { generateToken } from "../utils/jwt";

export async function register(data: any) {
  const hashed = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashed,
    },
  });

  return user;
}

export async function login(data: any) {
  const user = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (!user) throw new Error("User not found");

  const valid = await comparePassword(data.password, user.password);

  if (!valid) throw new Error("Invalid password");

  const token = await generateToken({ userId: user.id });

  return { user, token };

}