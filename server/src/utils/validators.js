import { body, param, query } from 'express-validator';

export const validate = (validations) => {
  return async (req, res, next) => {
    for (const validation of validations) {
      const result = await validation.run(req);
      if (result.errors.length) break;
    }
    const errors = req.validationErrors?.() || [];
    // express-validator v7 doesn't attach by default; use result
    // We'll manually gather from request after running
    const { validationResult } = await import('express-validator');
    const result = validationResult(req);
    if (!result.isEmpty()) {
      return res.status(400).json({ errors: result.array() });
    }
    next();
  };
};

export const registerValidation = validate([
  body('name').isString().isLength({ min: 2 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
]);

export const loginValidation = validate([
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
]);

export const bookCreateValidation = validate([
  body('title').isString().notEmpty(),
  body('author').isString().notEmpty(),
  body('description').optional().isString(),
  body('genres').optional().isArray(),
  body('isbn').isString().notEmpty(),
  body('totalCopies').isInt({ min: 0 })
]);

export const bookUpdateValidation = validate([
  body('title').optional().isString(),
  body('author').optional().isString(),
  body('description').optional().isString(),
  body('genres').optional().isArray(),
  body('isbn').optional().isString(),
  body('totalCopies').optional().isInt({ min: 0 }),
  body('availableCopies').optional().isInt({ min: 0 })
]);

export const issueValidation = validate([
  body('userId').optional().isString(),
  body('bookId').isString(),
  body('days').isInt({ min: 1, max: 60 })
]);

export const returnValidation = validate([
  body('issueId').isString()
]);
