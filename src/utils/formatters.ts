/**
 * Capitalizes the first letter of a string
 */
const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export { default as formatDateAndTime } from "@src/utils/formatDateAndTime";
export { capitalize };
