import {Router} from 'express';
import { trainingController } from '../controllers/trainingController';
import  {authenticate} from '../middleware/authMiddleware';
import { authorize } from '../middleware/roleMiddleware';

const router = Router();

router.use(authenticate);
/**
 * @swagger
 * /api/trainings:
 *   get:
 *     summary: Λίστα προπονήσεων
 *     tags: [Trainings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Λίστα προπονήσεων, με την πιο κοντινή πρώτη
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Training'
 *       401:
 *         description: Λείπει ή είναι άκυρο το token
 */
router.get('/', trainingController.getAll);
/**
 * @swagger
 * /api/trainings/{id}:
 *   get:
 *     summary: Μία προπόνηση με βάση το id
 *     tags: [Trainings]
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
 *         description: Η προπόνηση
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Training'
 *       404:
 *         description: Δεν βρέθηκε
 */
router.get('/:id', trainingController.getById);

//only coach andmin
/**
 * @swagger
 * /api/trainings:
 *   post:
 *     summary: Δημιουργία προπόνησης (μόνο admin)
 *     tags: [Trainings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, date, location]
 *             properties:
 *               title:
 *                 type: string
 *                 example: Αντοχή
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: 2026-12-05T18:00:00
 *               location:
 *                 type: string
 *                 example: Γήπεδο Α
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Η προπόνηση δημιουργήθηκε
 *       400:
 *         description: Λείπουν πεδία
 *       403:
 *         description: Μόνο για admin
 */
router.post('/', authorize('admin'), trainingController.create);
/**
 * @swagger
 * /api/trainings/{id}:
 *   put:
 *     summary: Αλλαγή προπόνησης (μόνο admin)
 *     tags: [Trainings]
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
 *               title:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *               location:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Η ενημερωμένη προπόνηση
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκε
 */
router.put('/:id', authorize('admin'), trainingController.update);
/**
 * @swagger
 * /api/trainings/{id}:
 *   delete:
 *     summary: Διαγραφή προπόνησης (μόνο admin)
 *     tags: [Trainings]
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
 *         description: Η προπόνηση διαγράφηκε
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκε
 */
router.delete('/:id', authorize('admin'), trainingController.delete); 

export default router;