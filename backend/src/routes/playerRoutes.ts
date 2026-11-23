import { Router } from 'express';
import { playerController } from '../controllers/playerController';
import { authenticate } from '../middleware/authMiddleware';
import { authorize } from '../middleware/roleMiddleware';


const router = Router();

router.use(authenticate);

//All logged in Users
/**
 * @swagger
 * /api/players:
 *   get:
 *     summary: Λίστα όλων των παικτών
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Λίστα παικτών
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Player'
 *       401:
 *         description: Λείπει ή είναι άκυρο το token
 */

router.get('/', playerController.getAll);  //list of all players

/**
 * @swagger
 * /api/players/me:
 *   get:
 *     summary: Το προφίλ παίκτη του συνδεδεμένου χρήστη
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Το προφίλ του παίκτη
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Player'
 *       404:
 *         description: Δεν υπάρχει προφίλ παίκτη για αυτόν τον λογαριασμό
 */

router.get('/me', playerController.getMine); //my profile
/**
 * @swagger
 * /api/players/{id}:
 *   get:
 *     summary: Ένας παίκτης με βάση το id
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Το id του παίκτη
 *     responses:
 *       200:
 *         description: Ο παίκτης
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Player'
 *       404:
 *         description: Δεν βρέθηκε
 */
router.get('/:id', playerController.getById); //one player by id
/**
 * @swagger
 * /api/players:
 *   post:
 *     summary: Δημιουργία παίκτη (μόνο admin)
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [user, position, age, jerseyNumber, height]
 *             properties:
 *               user:
 *                 type: string
 *                 description: Το id του λογαριασμού (User)
 *               position:
 *                 type: string
 *                 enum: [PG, SG, SF, PF, C]
 *               age:
 *                 type: number
 *               jerseyNumber:
 *                 type: number
 *               height:
 *                 type: number
 *     responses:
 *       201:
 *         description: Ο παίκτης δημιουργήθηκε
 *       400:
 *         description: Λείπουν πεδία
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν υπάρχει ο χρήστης
 *       409:
 *         description: Υπάρχει ήδη προφίλ ή ο αριθμός φανέλας
 */
router.post('/' , authorize('admin'), playerController.create); //create new player
/**
 * @swagger
 * /api/players/{id}:
 *   put:
 *     summary: Αλλαγή στοιχείων παίκτη (μόνο admin)
 *     tags: [Players]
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
 *               position:
 *                 type: string
 *                 enum: [PG, SG, SF, PF, C]
 *               age:
 *                 type: number
 *               jerseyNumber:
 *                 type: number
 *               height:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [active, injured]
 *     responses:
 *       200:
 *         description: Ο ενημερωμένος παίκτης
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκε
 */
router.put('/:id', authorize('admin'), playerController.update); //update player by id
/**
 * @swagger
 * /api/players/{id}:
 *   delete:
 *     summary: Διαγραφή παίκτη (μόνο admin)
 *     tags: [Players]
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
 *         description: Ο παίκτης διαγράφηκε
 *       403:
 *         description: Μόνο για admin
 *       404:
 *         description: Δεν βρέθηκε
 */
router.delete('/:id', authorize('admin'), playerController.delete); //delete player by id   

export default router;
