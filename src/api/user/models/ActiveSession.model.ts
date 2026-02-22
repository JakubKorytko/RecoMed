interface ActiveSession {
  id: string;
  device: string;
  location: string;
  time: string;
  isCurrentSession: boolean;
}

export default ActiveSession;
