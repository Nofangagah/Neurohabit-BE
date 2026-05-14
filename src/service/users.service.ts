import { prisma } from "../config/prisma.ts";
import bcrypt from 'bcrypt';


export const getAllUsers = async () => {

  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true
    }
  });
  return users;

};

export const getUserById = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
  });
  if (!user) {
    throw new Error("User not found");
  }
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };
}



export const editUser = async (id: string, name?: string, email?: string, password?: string) => {
  const updatedData: any = {};

  if (name) updatedData.name = name;
  if (email) updatedData.email = email;
  if (password) updatedData.password = await bcrypt.hash(password, 10);

  try {
    const updatedUser = await prisma.user.update({
      where: { id },
      data: updatedData,
    });

    return {
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      createdAt: updatedUser.createdAt
    };

  } catch (error: any) {
    if (error.code === "P2002") {
      throw new Error("Email already exists");
    }
    if (error.code === "P2025") {
      throw new Error("User not found");
    }
    throw error;
  }
};

export const getme = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });
  if (!user) {
    throw new Error("User not found");
  }
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };

}

