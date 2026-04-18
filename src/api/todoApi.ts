import type { TodoRaw, User } from '../types/todo';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function fetchTodos(): Promise<TodoRaw[]> {
  const res = await fetch(`${BASE_URL}/todos`);
  if (!res.ok) throw new Error('Failed to fetch todos');
  return res.json();
}

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}
