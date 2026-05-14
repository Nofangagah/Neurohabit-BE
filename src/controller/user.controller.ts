import { getAllUsers, getUserById, editUser, getme } from "../service/users.service.ts";
import type { GlobalResponse } from "../interface/global.response.ts";


export const getAllUsersController = async (req: any, res: any) => {
    try {
        const users = await getAllUsers();
        const response: GlobalResponse = {
            success: true,
            message: "Users retrieved successfully",
            data: users
        };
        res.json(response);
        
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve users",
            error: error.message
        };
        res.status(500).json(response);
    }

}

export const getUserByIdController = async (req: any, res: any) => {
    const { id } = req.params;
    try {
        const user = await getUserById(id);
        const response: GlobalResponse = {
            success: true,
            message: "User retrieved successfully",
            data: user
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve user",
            error: error.message
        };
        res.status(404).json(response);
    }
}

export const editUserController = async (req: any, res: any) => {
    const userId = req.userId;
    const { name, email, password } = req.body;
    try {
        const updatedUser = await editUser(userId, name, email, password);
        const response: GlobalResponse = {
            success: true,
            message: "User updated successfully",
            data: updatedUser
        };
        res.json(response);
    }
    catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to update user",
            error: error.message
        };
        res.status(400).json(response);
    }
}



export const getMeController = async (req: any, res: any) => {
  const userId = req.userId;
    try {
        const user = await getme(userId);
        const response: GlobalResponse = {
            success: true,
            message: "User retrieved successfully",
            data: user
        };
        res.json(response);
    } catch (error: any) {
        const response: GlobalResponse = {
            success: false,
            message: "Failed to retrieve user",
            error: error.message
        };
        res.status(404).json(response);
    }
}