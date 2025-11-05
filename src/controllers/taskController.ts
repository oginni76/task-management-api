import { Request, Response } from "express";
import db from "../config/db";
import { TaskReqBody, TaskRes, JwtPayload } from "../types";
import { ResultSetHeader, RowDataPacket } from "mysql2";

export const createTask = async (req: Request<{}, {}, TaskReqBody>, res: Response) => {
    try {
        const {title, description, due_date } = req.body;
        const user = req.user as JwtPayload;
        
        //adding task
        const [result] = await db.query<ResultSetHeader>(
            'INSERT INTO tasks (title, description, status, due_date, user_id) VALUES (?, ?, ?, ?, ?)',
            [title, description || null, 'pending', due_date || null, user.id]
        );

        //fetch task 
        const [tasks] = await db.query<RowDataPacket[]>(
            'SELECT id, title, description, status, due_date, created_at, updated_at, user_id FROM tasks where id = ?',
            [result.insertId]
        );

        return res.status(201).json(tasks[0]);
    } catch (error) {
        console.error('Task create error:', error);
        return res.status(500).json({message: 'Internal server error'})
    }
};