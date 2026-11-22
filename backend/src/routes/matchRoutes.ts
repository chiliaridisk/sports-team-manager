import { Router } from 'express';
import { matchController } from '../controllers/matchController';
import { authenticate } from '../middleware/authMiddleware';
import { authorize } from '../middleware/roleMiddleware';

const router = Router();

router.use(authenticate);

router.get('/' , matchController.getAll);
router.get('/:id' , matchController.getById);

//only coach

router.post('/', authorize('admin') , matchController.create);
router.put('/:id', authorize('admin'), matchController.update);
router.delete('/:id' , authorize('admin'), matchController.delete);

export default router;