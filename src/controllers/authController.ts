import { Request, Response } from "express";
import bcrypt from 'bcrypt'; 
import db from "../config/db";
import { RegReqBody, UserRes } from "../types/auth";
import { ResultSetHeader, RowDataPacket } from "mysql2";

export const registerUser = async (req: Request<{}, {}, RegReqBody>, res: Response) => {
  try {
    const { username, password } = req.body;

    //@ts-ignore
    const [existingUsers] = await db.query<RowDataPacket>(
        'select id FROM users WHERE username = ?',
        [username]
    );

    if (existingUsers.length > 0) {
        return res.status(409).json({ message: 'Username taken'});
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const [result] = await db.query<ResultSetHeader>(
        'INSERT INTO users (username, password) VALUES (?, ?)',
        [username, hashedPassword]
    );

    return res.status(201).json({
        message: 'User registration successful',
        userId: result.insertId,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({message: 'Internal server error'});
  }
};