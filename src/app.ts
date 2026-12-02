import express, { type Request, type Response } from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

/**
 * Parse a single query parameter into a finite number.
 * Returns null if the value is missing, empty, repeated, or not a valid number.
 */
function parseOperand(value: unknown): number | null {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

/**
 * Parse `a` and `b` from the request query. Sends a 400 response and
 * returns null if either operand is invalid.
 */
function parseOperands(req: Request, res: Response): { a: number; b: number } | null {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);
  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return null;
  }
  return { a, b };
}

app.get('/api/v1/add', function (req, res) {
  const operands = parseOperands(req, res);
  if (!operands) return;
  res.json({ result: operands.a + operands.b });
});

app.get('/api/v1/subtract', function (req, res) {
  const operands = parseOperands(req, res);
  if (!operands) return;
  res.json({ result: operands.a - operands.b });
});

app.get('/api/v1/multiply', function (req, res) {
  const operands = parseOperands(req, res);
  if (!operands) return;
  res.json({ result: operands.a * operands.b });
});

app.get('/api/v1/divide', function (req, res) {
  const operands = parseOperands(req, res);
  if (!operands) return;
  if (operands.b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.json({ result: operands.a / operands.b });
});
