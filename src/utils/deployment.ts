import values from '@src/values';

const isDeployedEnvironment = () => {
  const env = values.env;
  return env === 'staging' || env === 'production';
};

export default isDeployedEnvironment;
