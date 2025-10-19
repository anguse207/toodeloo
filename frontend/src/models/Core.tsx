export interface User {
  id: string,
  oauth_id: string,
  oauth_provider: string,
  nickname: string,
  deleted_time: number,
}

export interface List {
  id: string;
  user_id: string;
  origin_time: number;
  label: string;
  deleted_time: number;
}

export interface Task {
  id: string;
  list_id: string;
  origin_time: number;
  title: string;
  content: string;
  done: boolean;
  snoozed_until: number;
  deleted_time: number;
  last_activity: number;
}
