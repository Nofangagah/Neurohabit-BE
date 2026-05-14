import bcrypt from "bcrypt";
import { prisma } from "../config/prisma.ts";
import { generateToken, generateRefreshToken } from "../utils/create.token.ts";
import jwt from "jsonwebtoken";

export const createUser = async (name: string, email: string, password: string) => {
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const newUser = await prisma.user.create({
            data: {
                name,
                email: email.toLowerCase(),
                password: hashedPassword,
            },
        });

        return {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
        };

    } catch (error: any) {
        if (error.code === "P2002") {
            throw new Error("Email already exists");
        }
        throw error;
    }
};


export const loginUser = async (email: string, password: string) => {
    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) throw new Error("Invalid email or password");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Invalid email or password");

    const accessToken = generateToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    await prisma.refreshToken.create({
        data: {
            token: refreshToken,
            userId: user.id,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
    });

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
        accessToken,
        refreshToken,
    };
};


export const logoutUser = async (refreshToken: string) => {
    if (!refreshToken) return;

    await prisma.refreshToken.deleteMany({
        where: { token: refreshToken },
    });
};


export const refreshAccessToken = async (refreshToken: string) => {
    if (!refreshToken) {
        throw new Error("No refresh token provided");
    }


    const stored = await prisma.refreshToken.findUnique({
        where: { token: refreshToken },
    });
   

    if (!stored) {
        throw new Error("Invalid refresh token");
    }


    if (stored.expiresAt < new Date()) {
        throw new Error("Refresh token expired");
    }


    try {
        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!);
    } catch {
        throw new Error("Invalid refresh token");
    }


    await prisma.refreshToken.delete({
        where: { token: refreshToken },
    });

    const newRefreshToken = generateRefreshToken(stored.userId);

    await prisma.refreshToken.create({
        data: {
            token: newRefreshToken,
            userId: stored.userId,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
    });


    const newAccessToken = generateToken(stored.userId);

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
    };
};

