export interface RegReqBody {
    username: string;
    password: string;
}

export interface UserRes {
    id: number;
    username: string;
    created_at: Date | string;
}

export interface LoginReqBody {
    username: string;
    password: string;
}

export interface LoginRes {
    token?: string;
    message?: string;
}

export interface JwtPayload {
    id: number;
    username: string;
}

export interface TaskReqBody {
    title: string;
    description?: string;
    due_date?: string;
}

export interface TaskRes {
  id: number;
  title: string;
  description: string | null;
  status: 'pending' | 'completed';
  due_date: Date | null;
  created_at: Date;
  updated_at: Date;
  user_id: number;
}

export interface TaskParams {
    status?: 'pending' | 'completed';
    due_date?: string;
}

export interface UpdateTaskReqBody {
    title?: string;
    description?: string | null;
    status?: 'pending' | 'completed';
    due_date?: string | null;
}