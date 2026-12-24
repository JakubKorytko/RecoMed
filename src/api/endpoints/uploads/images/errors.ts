class FileTooLargeError extends Error {
  megabytes: number;

  constructor(maxBytes: number) {
    super('The file is too large.');
    this.megabytes = Math.floor(maxBytes / (1024 * 1024));
  }
}

class UnreadableImageError extends Error {
  constructor() {
    super('The image could not be read.');
  }
}

export { FileTooLargeError, UnreadableImageError };
