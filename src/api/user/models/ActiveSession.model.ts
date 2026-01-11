interface ActiveSession {
  device: string;
  location: string;
  time: Date;
  isCurrentSession?: boolean;
}

export default ActiveSession;
