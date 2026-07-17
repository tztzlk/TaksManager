import { Request, Response } from "express";
import { generateRefreshToken, loginUser, registerUser, removeRefreshToken } from "./auth.service";
import jwt from "jsonwebtoken";

export const registerController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await registerUser(email, password);
    const { password_hash, ...safeUser } = user;
    res.status(201).json({ message: 'User registered successfully', user: safeUser });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};


export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await loginUser(email, password);

    const accessToken = jwt.sign(
      { userId: user.id },
      process.env.ACCESS_TOKEN_SECRET!,
      { expiresIn: '15m' }
    );

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // +7 дней
    const refreshTokenRecord = await generateRefreshToken(user.id, expiresAt);

    res.cookie('refreshToken', refreshTokenRecord.token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({ accessToken });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const logoutController = async (req: Request, res: Response) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            return res.status(400).json({ message: 'Refresh token not found' });
        }

        await removeRefreshToken(refreshToken);
        res.clearCookie('refreshToken');
        res.status(200).json({ message: 'Logged out successfully' });
    } catch (err: any) {
        res.status(500).json({ message: `Server Error ${err}` });
  }
};