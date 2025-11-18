export interface ITask {
  _id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  dueDate?: string;
  createdAt?: string;
}

export interface TaskTableProps {
  tasks: ITask[];
  onEdit: (task: ITask) => void;
  onDelete: (taskId: string) => void;
  onView: (task: ITask) => void;
}

export interface IUser {
  _id: string;
  userName: string;
  email: string;
  isAdmin: boolean;
  createdAt?: string;
}
export interface UserTableProps {
  users: IUser[];
  onView: (user: IUser) => void;
}