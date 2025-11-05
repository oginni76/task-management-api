import { NextFunction, Request, Response } from "express";
import db from "../config/db";
import { TaskReqBody, TaskRes, JwtPayload, TaskParams, UpdateTaskReqBody } from "../types";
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

//faced an issue here
//online said query params are the 4th generic parameter
//so i added an extra {}
//this also filters for status and duedate
export const listTask = async(req: Request<{}, {}, {}, TaskParams>, res: Response) => {
    try {
        const user = req.user as JwtPayload;
        const {status, due_date} = req.query;

        let query = 'SELECT id, title, description, status, due_date, created_at, updated_at, user_id FROM tasks WHERE user_id = ?';
        const params: (string | number)[] = [user.id];

        if (status) {
            query += ' AND status = ?';
            params.push(status);
        }
        if (due_date) {
            query += ' AND DATE(due_date) = ?';
            params.push(due_date);
        }

        query += ' ORDER BY created_at DESC';

        const [tasks] = await db.query<RowDataPacket[]>(query, params);

        return res.status(200).json(tasks);
    } catch (error) {
        console.error('Task listing error:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};


export const updateTask = async (
  req: Request<{ id: string }, {}, UpdateTaskReqBody>,
  res: Response
) => {
  try {
    const taskId = parseInt(req.params.id);
    if (isNaN(taskId)) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }

    const user = req.user as JwtPayload;
    const { title, description, status, due_date } = req.body;

    // Check if task exists and belongs to user
    const [tasks] = await db.query<RowDataPacket[]>(
      'SELECT id FROM tasks WHERE id = ? AND user_id = ?',
      [taskId, user.id]
    );
    if (tasks.length === 0) {
      return res.status(404).json({ message: 'Task not found or not authorized' });
    }

    // Build dynamic update query
    const updates: string[] = [];
    const params: (string | number | null)[] = [];

    if (title !== undefined) {
      updates.push('title = ?');
      params.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      params.push(description);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      params.push(status);
    }
    if (due_date !== undefined) {
      updates.push('due_date = ?');
      params.push(due_date);
    }

    if (updates.length === 0) {
      return res.status(400).json({ message: 'No fields provided to update' });
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    params.push(taskId, user.id);

    const query = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`;

    await db.query(query, params);

    // Fetch updated task
    const [updatedTasks] = await db.query<RowDataPacket[]>(
      'SELECT id, title, description, status, due_date, created_at, updated_at, user_id FROM tasks WHERE id = ?',
      [taskId]
    );

    return res.status(200).json(updatedTasks[0]);
  } catch (error) {
    console.error('Task update error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};


export const deleteTask = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const taskId = parseInt(req.params.id);
    if (isNaN(taskId)) {
      return res.status(400).json({ message: 'Invalid task ID' });
    }

    const user = req.user as JwtPayload;

    // Check if task exists and belongs to user
    const [tasks] = await db.query<RowDataPacket[]>(
      'SELECT id FROM tasks WHERE id = ? AND user_id = ?',
      [taskId, user.id]
    );
    if (tasks.length === 0) {
      return res.status(404).json({ message: 'Task not found or not authorized' });
    }

    // Delete task
    await db.query('DELETE FROM tasks WHERE id = ? AND user_id = ?', [taskId, user.id]);

    return res.status(204).send();
  } catch (error) {
    console.error('Task deletion error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};