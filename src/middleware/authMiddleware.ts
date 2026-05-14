import jwt from "jsonwebtoken";

export const authMiddleware = (req: any, res: any, next: any) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        error: "No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded: any = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET!
    );
      
    req.userId = decoded.id;

    next();
  } catch (error: any) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
      error: "Invalid or expired token",
    });
  }
};