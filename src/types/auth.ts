export interface RegReqBody {
    username: string;
    password: string;
}

export interface UserRes {
    id: number;
    username: string;
    created_at: Date | string;
}