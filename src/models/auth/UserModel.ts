export type EUserState = 'ACTIVE' | 'INACTIVE';

export interface UserModel {
  id: number;
  name: string;
  surName: string;
  email: string;
  password?: string;
  userState: EUserState;
  createdAt: string;
  updatedAt: string;
}
