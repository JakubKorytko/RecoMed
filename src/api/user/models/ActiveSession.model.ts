interface ActiveSession {
  id: number;
  device: string;
  location: string;
  time: string;
  isCurrentSession: boolean;
}

export default ActiveSession;
