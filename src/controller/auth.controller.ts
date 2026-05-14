import { createUser, loginUser, logoutUser, refreshAccessToken } from "../service/auth.service.ts";
import type { GlobalResponse } from "../interface/global.response.ts";

export const createUserController = async (req: any, res: any) => {
  try {
    const { name, email, password } = req.body;

    const newUser = await createUser(name, email, password);

    const response: GlobalResponse = {
      success: true,
      message: "User created successfully",
      data: newUser,
    };

    res.status(201).json(response);

  } catch (error: any) {
    const response: GlobalResponse = {
      success: false,
      message: "Failed to create user",
      error: error.message,
    };

    res.status(400).json(response);
  }
};


export const loginUserController = async (req: any, res: any) => {
  try {
    const { email, password } = req.body;

    const { user, accessToken, refreshToken } = await loginUser(email, password);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const response: GlobalResponse = {
      success: true,
      message: "Login successful",
      data: {
        user,
        accessToken,
      },
    };

    res.json(response);

  } catch (error: any) {
    const response: GlobalResponse = {
      success: false,
      message: "Failed to login",
      error: error.message,
    };

    res.status(401).json(response);
  }
};


export const logoutUserController = async (req: any, res: any) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    await logoutUser(refreshToken);

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    const response: GlobalResponse = {
      success: true,
      message: "Logout successful",
    };

    res.json(response);

  } catch (error: any) {
    const response: GlobalResponse = {
      success: false,
      message: "Failed to logout",
      error: error.message,
    };

    res.status(500).json(response);
  }
};

export const refreshTokenController = async (req: any, res: any) => {
  try {
    const oldRefreshToken = req.cookies.refreshToken;

    const { accessToken, refreshToken: newRefreshToken } =
      await refreshAccessToken(oldRefreshToken);

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const response: GlobalResponse = {
      success: true,
      message: "Token refreshed successfully",
      data: {
        accessToken,
      },
    };

    res.json(response);

  } catch (error: any) {
    const response: GlobalResponse = {
      success: false,
      message: "Failed to refresh token",
      error: error.message,
    };

    res.status(401).json(response);
  }
};