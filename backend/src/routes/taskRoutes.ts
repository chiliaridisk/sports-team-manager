import {Router} from 'express';
import {taskController} from '../controllers/taskController';
import { authenticate } from '../middleware/authMiddleware';   
import { authorize } from '../middleware/roleMiddleware';

const router = Router();

router.use(authenticate);
/**
 * @swagger
 * /api/tasks:
 *   get:
 *     summary: Λίστα tasks (admin όλα, παίκτης μόνο τα δικά του)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Λίστα tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 *       401:
 *         description: Λείπει ή είναι άκυρο το token
 *       404:
 *         description: Ο παίκτης δεν έχει προφίλ
 */
router.get('/', taskController.getAll);
/**
 * @swagger
 * /api/tasks/training/{trainingId}:
 *   get:
 *     summary: Tasks μιας προπόνησης (μόνο admin)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: trainingId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Λίστα tasks της προπόνησης
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 *       403:
 *         description: Μόνο για admin
 */
router.get('/training/:trainingId' , authorize('admin'), taskController.getByTraining);
/**
 * @swagger
 * /api/tasks/{id}:
 *   get:
 *     summary: Ένα task (ο παίκτης μόνο αν είναι δικό του)
 *     tags: [Tasks]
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
 *         description: Το task
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       403:
 *         description: Το task δεν ανήκει στον παίκτη
 *       404:
 *         description: Δεν βρέθηκε
 */
router.get('/:id', taskController.getById);
/**
 * @swagger
 * /api/tasks:
 *   post:
 *     summary: Δημιουργία task (μόνο admin)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, training, assignedTo]
 *             properties:
 *               title:
 *                 type: string
 *                 example: 100 βολές
 *               description:
 *                 type: string
 *               training:
 *                 type: string
 *                 description: Το id της προπόνησης
 *               assignedTo:
 *                 type: string
 *                 description: Το id του παίκτη (Player)
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Το task δημιουργήθηκε με status pending
 *       400:
 *         description: Λείπουν πεδία
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν υπάρχει η προπόνηση ή ο παίκτης
 */
router.put('/:id', taskController.update);
/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     summary: Αλλαγή task (admin όλα, παίκτης μόνο το status των δικών του)
 *     tags: [Tasks]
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
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, done]
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Το ενημερωμένο task
 *       403:
 *         description: Το task δεν ανήκει στον παίκτη
 *       404:
 *         description: Δεν βρέθηκε
 */
router.post('/' , authorize('admin'), taskController.create);
/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     summary: Διαγραφή task (μόνο admin)
 *     tags: [Tasks]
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
 *         description: Το task διαγράφηκε
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκε
 */
router.delete('/:id', authorize('admin'), taskController.delete);

export default router;
