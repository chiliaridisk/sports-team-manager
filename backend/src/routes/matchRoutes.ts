import { Router } from 'express';
import { matchController } from '../controllers/matchController';
import { authenticate } from '../middleware/authMiddleware';
import { authorize } from '../middleware/roleMiddleware';

const router = Router();

router.use(authenticate);
/**
 * @swagger
 * /api/matches:
 *   get:
 *     summary: Λίστα αγώνων
 *     tags: [Matches]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Λίστα αγώνων, με τον πιο κοντινό πρώτο
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Match'
 *       401:
 *         description: Λείπει ή είναι άκυρο το token
 */
router.get('/' , matchController.getAll);
/**
 * @swagger
 * /api/matches/{id}:
 *   get:
 *     summary: Ένας αγώνας με βάση το id
 *     tags: [Matches]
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
 *         description: Ο αγώνας
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Match'
 *       404:
 *         description: Δεν βρέθηκε
 */
router.get('/:id' , matchController.getById);

//only coach
/**
 * @swagger
 * /api/matches:
 *   post:
 *     summary: Δημιουργία αγώνα (μόνο admin)
 *     tags: [Matches]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [opponent, date, location]
 *             properties:
 *               opponent:
 *                 type: string
 *                 example: Άρης
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: 2026-12-05T19:00:00
 *               location:
 *                 type: string
 *                 example: Γήπεδο Α
 *               isHome:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Ο αγώνας δημιουργήθηκε
 *       400:
 *         description: Λείπουν πεδία
 *       403:
 *         description: Μόνο για admin
 */
router.post('/', authorize('admin') , matchController.create);
/**
 * @swagger
 * /api/matches/{id}:
 *   put:
 *     summary: Αλλαγή αγώνα ή καταχώρηση σκορ (μόνο admin)
 *     tags: [Matches]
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
 *               opponent:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *               location:
 *                 type: string
 *               isHome:
 *                 type: boolean
 *               result:
 *                 type: object
 *                 properties:
 *                   ourScore:
 *                     type: number
 *                     example: 85
 *                   opponentScore:
 *                     type: number
 *                     example: 79
 *     responses:
 *       200:
 *         description: Ο ενημερωμένος αγώνας
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκε
 */
router.put('/:id', authorize('admin'), matchController.update);
/**
 * @swagger
 * /api/matches/{id}:
 *   delete:
 *     summary: Διαγραφή αγώνα (μόνο admin)
 *     tags: [Matches]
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
 *         description: Ο αγώνας διαγράφηκε
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκε
 */
router.delete('/:id' , authorize('admin'), matchController.delete);

export default router;