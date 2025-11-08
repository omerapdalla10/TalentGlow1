export const catchAsync = fn => {
  return (req, res, next) => {
    fn(req, res, next).catch(err => {
      console.log('ERROR:', err); // Ku daray si loo arko error-ka buuxa
      next(err);
    });
  };
};
