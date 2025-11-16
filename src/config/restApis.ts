import { API_BASE_URL } from './env';

const VERSION = '/v1';
const DEV = '/dev';
const ROOT = `${API_BASE_URL}`;
const USER = `${ROOT}/user`;
const TASK = `${ROOT}/task`;

export const restApis = {
  user: {
    create: `${USER}/create-user`,
    login: `${USER}/login`,
    delete: `${USER}/delete-user`,
    get: `${USER}/get-user`,
    update: `${USER}/update-user`,
  },
  task: {
    create: `${TASK}/create-task`,
    update: (id: number) => `${TASK}/update-task/${id}`,
    delete: (id: number) => `${TASK}/delete-task/${id}`,
    complete: (id: number) => `${TASK}/completed-task/${id}`,
    get: (id: number) => `${TASK}/get-task/${id}`,
    getAllActive: `${TASK}/get-all-active-tasks`,
    getAllCompleted: `${TASK}/get-all-completed-tasks`,
  },
};
