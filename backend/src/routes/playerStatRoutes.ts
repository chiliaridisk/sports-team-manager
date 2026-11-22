import { Router } from "express";
import { playerStatController } from "../controllers/playerStatController";
import { authenticate } from "../middleware/authMiddleware";
import { authorize } from "../middleware/roleMiddleware";

const router = Router();

router.use(authenticate);

router.get('player/:playerId' , playerStatController.getByPlayer);
router.get('player/:playerId/averages' , playerStatController.getAverages);
router.get('match/:matchId' , playerStatController.getByMatch);

router.post('/', authorize('admin') , playerStatController.create);
router.put('/:id' , authorize('admin') , playerStatController.update);
router.delete('/:id' , authorize('admin') , playerStatController.delete);

export default router;

