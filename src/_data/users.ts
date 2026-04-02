import { Prisma, Role } from "@prisma/client";
import bcrypt from "bcrypt";

export const users: Prisma.UserCreateInput[] = [
  {
    name: "Asta",
    email: "Asta@gmail.com",
    password: bcrypt.hashSync("123456", 10),
    role: Role.admin,
  },
  {
    name: "Cheongmyeong",
    email: "Cheongmyeong@gmail.com",
    password: bcrypt.hashSync("123456", 10),
    role: Role.vendor,
  },
  {
    name: "yuno",
    email: "yuno@gmail.com",
    password: bcrypt.hashSync("123456", 10),
    role: Role.vendor,
  },
  {
    name: "naruto",
    email: "naruto@gmail.com",
    password: bcrypt.hashSync("123456", 10),
    role: Role.vendor,
  },
];
