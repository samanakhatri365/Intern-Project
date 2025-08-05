import express from 'express';
import {
  getAllProduct,
  createProduct,
  getProductById
} from '../controller/productcontroller.js';

const router = express.Router();

router.get('/', getAllProduct);
router.post('/', createProduct);
router.get('/:id', getProductById);

export default router;
