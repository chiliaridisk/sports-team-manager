import { Router } from "express";
import { playerStatController } from "../controllers/playerStatController";
import { authenticate } from "../middleware/authMiddleware";
import { authorize } from "../middleware/roleMiddleware";

const router = Router();

router.use(authenticate);
/**
 * @swagger
 * /api/stats/player/{playerId}:
 *   get:
 *     summary: Στατιστικά ενός παίκτη (ο παίκτης μόνο τα δικά του)
 *     tags: [Stats]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: playerId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Λίστα στατιστικών
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PlayerStat'
 *       403:
 *         description: Δεν επιτρέπεται η πρόσβαση
 */
router.get('player/:playerId' , playerStatController.getByPlayer);
/**
 * @swagger
 * /api/stats/player/{playerId}/averages:
 *   get:
 *     summary: Μέσοι όροι ενός παίκτη
 *     tags: [Stats]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: playerId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Αγώνες και μέσοι όροι
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Averages'
 *       403:
 *         description: Δεν επιτρέπεται η πρόσβαση
 */
router.get('player/:playerId/averages' , playerStatController.getAverages);
/**
 * @swagger
 * /api/stats/match/{matchId}:
 *   get:
 *     summary: Στατιστικά όλων των παικτών ενός αγώνα
 *     tags: [Stats]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: matchId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Λίστα στατιστικών του αγώνα
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PlayerStat'
 */
router.get('match/:matchId' , playerStatController.getByMatch);
/**
 * @swagger
 * /api/stats:
 *   post:
 *     summary: Καταχώρηση στατιστικών (μόνο admin)
 *     tags: [Stats]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [player, match]
 *             properties:
 *               player:
 *                 type: string
 *                 description: Το id του παίκτη
 *               match:
 *                 type: string
 *                 description: Το id του αγώνα
 *               minutes:
 *                 type: number
 *                 example: 32
 *               points:
 *                 type: number
 *                 example: 18
 *               rebounds:
 *                 type: number
 *                 example: 5
 *               assists:
 *                 type: number
 *                 example: 7
 *     responses:
 *       201:
 *         description: Τα στατιστικά καταχωρήθηκαν
 *       400:
 *         description: Λείπουν πεδία
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν υπάρχει ο παίκτης ή ο αγώνας
 *       409:
 *         description: Υπάρχουν ήδη στατιστικά για αυτό το ζευγάρι
 */
router.post('/', authorize('admin') , playerStatController.create);
/**
 * @swagger
 * /api/stats/{id}:
 *   put:
 *     summary: Αλλαγή στατιστικών (μόνο admin)
 *     tags: [Stats]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               minutes:
 *                 type: number
 *               points:
 *                 type: number
 *               rebounds:
 *                 type: number
 *               assists:
 *                 type: number
 *     responses:
 *       200:
 *         description: Τα ενημερωμένα στατιστικά
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκαν
 */
router.put('/:id' , authorize('admin') , playerStatController.update);
/**
 * @swagger
 * /api/stats/{id}:
 *   delete:
 *     summary: Διαγραφή στατιστικών (μόνο admin)
 *     tags: [Stats]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Τα στατιστικά διαγράφηκαν
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκαν
 */
router.delete('/:id' , authorize('admin') , playerStatController.delete);

export default router;

