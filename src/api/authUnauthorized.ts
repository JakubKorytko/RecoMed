type UnauthorizedHandler = () => void;

let unauthorizedHandler: UnauthorizedHandler | null = null;

const setUnauthorizedHandler = (handler: UnauthorizedHandler | null) => {
  unauthorizedHandler = handler;
};

const notifyUnauthorized = () => {
  unauthorizedHandler?.();
};

const Unauthorized = {
  setUnauthorizedHandler,
  notifyUnauthorized,
};

export default Unauthorized;
