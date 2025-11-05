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