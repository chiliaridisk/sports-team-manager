import {Router} from 'express';
import {authController} from '../controllers/authController';
import { authenticate } from '../middleware/authMiddleware';


const router = Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Εγγραφή νέου χρήστη (ρόλος player)
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Player Two
 *               email:
 *                 type: string
 *                 example: player2@test.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       201:
 *         description: Ο χρήστης δημιουργήθηκε, επιστρέφει token και στοιχεία
 *       400:
 *         description: Λείπουν πεδία
 *       409:
 *         description: Το email χρησιμοποιείται ήδη
 */
router.post('/register', authController.register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Σύνδεση χρήστη
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: test@test.com
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Επιτυχής σύνδεση, επιστρέφει token και στοιχεία χρήστη
 *       400:
 *         description: Λείπουν email ή password
 *       401:
 *         description: Λάθος email ή password
 */
router.post('/login', authController.login);
router.post('/login', authController.login);



/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Στοιχεία του συνδεδεμένου χρήστη
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Το id και ο ρόλος του χρήστη από το token
 *       401:
 *         description: Λείπει ή είναι άκυρο το token
 */
router.get('/me', authenticate, (req, res) => {
  res.json({ user: (req as any).user });
});

/*router.get('/admin-test', authenticate, authorize('admin'), (req, res) => {
  res.json({ message: 'Welcome, admin' });
});*/
export default router;