import ApiError from '../utils/ApiError.js';

const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const data = req[property];
    const error = schema(data);

    if (error) {
      throw new ApiError(400, error);
    }

    next();
  };
};

export default validate;
