// Returns an error message, or null when the task body is valid
export const invalidTask = ({ title, done } = {}) => {
  if (typeof title !== "string" || title === "") return "title is required";
  if (done !== undefined && typeof done !== "boolean") return "done must be a boolean";
  return null;
};
