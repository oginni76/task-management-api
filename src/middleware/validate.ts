import { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';

export const validateReg = [
  check('username')
    .notEmpty()
    .withMessage('Username required')
    .isLength({min: 3, max: 50})
    .withMessage('Username must be more than 3 characters'),
  check('password')
    .notEmpty()
    .withMessage('Password Required')
    .isLength({ min: 6})
    .withMessage('Password must be at least 6 characters'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

export const validateLogin = [
  check('username')
    .notEmpty()
    .withMessage('Username is required'),
  check('password')
    .notEmpty()
    .withMessage('Password is required'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

//changed from validateTask in last commit to validateCreateTask
//cause i added another validate function for listtask
export const validateCreateTask = [
  check('title')
    .notEmpty()
    .withMessage('Title required')
    .isLength({max: 255})
    .withMessage('Title should not exceed 255 characters'),
  check('description')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  check('due_date')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date (YYYY-MM-DD)'),
  (req: Request, res: Response, next:NextFunction) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()});
    }
    next();
  }
];

export const validateListTasks = [
  check('status')
    .optional()
    .isIn(['pending', 'completed'])
    .withMessage('Status must be either "pending" or "completed"'),
  check('due_date')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date (YYYY-MM-DD)'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

export const validateUpdateTask = [
  check('title')
    .optional()
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be between 1 and 255 characters'),
  check('description')
    .optional({ nullable: true })
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  check('status')
    .optional()
    .isIn(['pending', 'completed'])
    .withMessage('Status must be either "pending" or "completed"'),
  check('due_date')
    .optional({ nullable: true })
    .isISO8601()
    .withMessage('Due date must be a valid date (YYYY-MM-DD)'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];


export const validateDeleteTask = [
    check('id')
    .isInt({ min: 1 })
    .withMessage('Task ID must be positive'),
    (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];