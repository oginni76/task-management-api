import { Request, Response } from "express";
import bcrypt from 'bcrypt'; 
import db from "../config/db";
import * as jwt from 'jsonwebtoken'
import { RegReqBody, UserRes, LoginReqBody, LoginRes } from "../types/auth";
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


export const loginUser = async (req: Request<{}, {}, LoginReqBody>, res: Response) => {
  try {
    const { username, password } = req.body;

    // Find user
    //@ts-ignore
    const [users] = await db.query<RowDataPacket>(
      'SELECT id, username, password, created_at FROM users WHERE username = ?',
      [username]
    );
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const user = users[0];

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    //Generate JWT
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET!,
      { expiresIn: '1h' }
    );


    // Return token
    return res.status(200).json({ token });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};