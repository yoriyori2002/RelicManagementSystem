import { addUser, getUsers } from '../repositories/userRepository';

export const fetchUsers = async () => {
  return getUsers();
};

export const createUser = async (name: string) => {
  addUser(name);
};