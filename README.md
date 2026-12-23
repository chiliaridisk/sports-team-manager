# Sports Team Manager

Εφαρμογή διαχείρισης αθλητικής ομάδας (μπάσκετ). Ο προπονητής (admin) διαχειρίζεται παίκτες, προπονήσεις, αγώνες και tasks. Οι παίκτες (player) βλέπουν τα δικά τους tasks και τα στατιστικά τους.

## Live

## Λογαριασμοί δοκιμής
| Admin (προπονητής) | test@test.com | 123456 |
| Player (παίκτης) | giannisantento@gmail.com | giannis12345 |

- Frontend: https://sports-team-manager-bay.vercel.app
- Backend API: https://sports-team-manager.onrender.com/api
- Swagger (τεκμηρίωση API): https://sports-team-manager.onrender.com/api-docs

> Το backend τρέχει σε free plan του Render: αν δεν έχει χρησιμοποιηθεί για λίγο, το πρώτο request μπορεί να αργήσει περίπου 1 λεπτό (cold start).

## Τεχνολογίες

| Επίπεδο | Τεχνολογίες |
|---|---|
| Frontend | React, TypeScript, Vite, React Router, Axios, custom CSS |
| Backend | Node.js, Express, TypeScript, Mongoose |
| Βάση δεδομένων | MongoDB Atlas |
| Authentication | JWT, bcrypt |
| Τεκμηρίωση | Swagger (OpenAPI) |
| Deploy | Vercel (frontend), Render (backend), MongoDB Atlas (DB) |

## Λειτουργίες

- **Authentication:** εγγραφή και είσοδος με JWT, δύο ρόλοι: `admin` (προπονητής) και `player`.
- **Παίκτες (admin):** δημιουργία, επεξεργασία, διαγραφή, φωτογραφία, φανέλα και θέση.
- **Προπονήσεις:** ο admin δημιουργεί, επεξεργάζεται και διαγράφει. Όλοι τις βλέπουν.
- **Tasks:** ο admin αναθέτει task σε έναν ή περισσότερους παίκτες (ένα task ανά παίκτη). Ο παίκτης βλέπει μόνο τα δικά του και μπορεί να αλλάξει μόνο την κατάστασή τους (εκκρεμεί ή ολοκληρώθηκε).
- **Αγώνες:** καταγραφή αγώνων και αποτελεσμάτων.
- **Στατιστικά:** στατιστικά ανά παίκτη. Ο παίκτης βλέπει μόνο τα δικά του.

## Αρχιτεκτονική

Η εφαρμογή έχει τρία επίπεδα και κάθε επίπεδο τρέχει σε ξεχωριστή υπηρεσία:

```
Browser
  │
  ▼
React SPA (Vercel)
  │  HTTPS, REST (JSON), header: Authorization: Bearer <JWT>
  ▼
Express API (Render)
  │  Mongoose
  ▼
MongoDB Atlas
```

### Δομή φακέλων

```
sports-team-manager/
├── backend/
│   └── src/
│       ├── config/        # σύνδεση στη βάση (db.ts), Swagger (swagger.ts)
│       ├── models/        # Mongoose schemas
│       ├── repositories/  # πρόσβαση στη βάση
│       ├── services/      # business logic και έλεγχοι πρόσβασης
│       ├── controllers/   # διαχείριση request και response
│       ├── routes/        # endpoints και middleware
│       ├── middleware/    # authenticate, authorize
│       └── server.ts      # σημείο εκκίνησης
└── frontend/
    └── src/
        ├── pages/         # σελίδες (state, κλήσεις API)
        ├── components/    # επαναχρησιμοποιήσιμα components (μόνο props)
        ├── context/       # AuthContext (χρήστης, token)
        ├── services/      # api.ts (Axios instance)
        └── css/           # styles ανά σελίδα
```

### Backend: αρχιτεκτονική σε επίπεδα (layered)

Κάθε request περνά από τα ίδια επίπεδα, και κάθε επίπεδο έχει μία μόνο ευθύνη:

```
Route → Controller → Service → Repository → Model → MongoDB
```

| Επίπεδο | Ευθύνη |
|---|---|
| **Route** | Ορίζει το URL και τα middleware (`authenticate`, `authorize('admin')`). |
| **Controller** | Παίρνει το request, καλεί το service και επιστρέφει response με τον σωστό HTTP κωδικό. |
| **Service** | Business logic: validations, κανόνες πρόσβασης (π.χ. ο player βλέπει μόνο τα δικά του tasks). |
| **Repository** | Η μόνη θέση που μιλάει με τη βάση (queries, populate). |
| **Model** | Mongoose schema: δομή και περιορισμοί των δεδομένων. |

Έτσι αν αλλάξει η βάση αλλάζει μόνο το repository, και αν αλλάξει ένας κανόνας αλλάζει μόνο το service.

### Authentication και ρόλοι

1. Με είσοδο (`POST /api/auth/login`) ο server επιστρέφει JWT με payload `{ id, role }` και διάρκεια 7 ημέρες.
2. Το frontend αποθηκεύει το token και ο Axios interceptor το στέλνει σε κάθε request ως `Authorization: Bearer <token>`.
3. Το middleware `authenticate` επαληθεύει το token (αλλιώς **401**).
4. Το middleware `authorize('admin')` ελέγχει τον ρόλο (αλλιώς **403**).
5. Οι κωδικοί αποθηκεύονται κατακερματισμένοι (hashed) με bcrypt.

### Μοντέλα δεδομένων

- **User:** name, email, password (hash), role
- **Player:** user (ref), jerseyNumber, position, photoUrl
- **Training:** title, date, location, description, createdBy
- **Task:** title, description, training (ref), assignedTo (ref Player), status (`pending` ή `done`), dueDate, createdBy
- **Match:** στοιχεία αγώνα και αποτέλεσμα
- **Stats:** στατιστικά ανά παίκτη και αγώνα

### Frontend

- Single Page Application με React Router. Το `AuthContext` κρατά τον τρέχοντα χρήστη και προστατεύει τις σελίδες ανά ρόλο.
- Οι **Pages** κρατούν το state και κάνουν τις κλήσεις στο API. Τα **Components** είναι καθαρά παρουσιαστικά και παίρνουν δεδομένα μόνο μέσω props.
- Το base URL του API διαβάζεται από τη μεταβλητή `VITE_API_URL`.

## Εγκατάσταση και εκτέλεση τοπικά

Προαπαιτούμενα: Node.js 18+ και ένα MongoDB Atlas cluster (ή τοπικό MongoDB).

### Backend

```bash
cd backend
npm install
cp .env.example .env     # συμπλήρωσε τις τιμές (δες παρακάτω)
npm run dev              # http://localhost:5000
```

Μεταβλητές περιβάλλοντος (`backend/.env`):

| Μεταβλητή | Περιγραφή |
|---|---|
| `PORT` | Η θύρα του server (προεπιλογή 5000). |
| `MONGODB_URI` | Το connection string του MongoDB Atlas. |
| `JWT_SECRET` | Μακρύ τυχαίο κλειδί για την υπογραφή των JWT. |

### Frontend

```bash
cd frontend
npm install
npm run dev              # http://localhost:5173
```

Προαιρετικά, για διαφορετικό backend, φτιάξε `frontend/.env` με `VITE_API_URL=<url>/api`. Αν λείπει, χρησιμοποιείται το `http://localhost:5000/api`.

## Build

| Φάκελος | Εντολή | Αποτέλεσμα |
|---|---|---|
| `backend` | `npm run build` | Η TypeScript μεταγλωττίζεται (`tsc`) στον φάκελο `dist/`. |
| `backend` | `npm start` | Τρέχει το `node dist/server.js`. |
| `frontend` | `npm run build` | Έλεγχος τύπων (`tsc -b`) και production bundle (Vite) στον φάκελο `dist/`. |

## Deploy

Η εφαρμογή είναι ανεβασμένη σε τρεις υπηρεσίες. Κάθε `git push` στο GitHub ξεκινά αυτόματα νέο build και deploy σε Render και Vercel (CI/CD).

### 1. Βάση: MongoDB Atlas
- Cluster σε free tier (M0) και ένας database user.
- Στο **Network Access** προστέθηκε η διεύθυνση `0.0.0.0/0`, επειδή το Render δεν έχει σταθερή IP.
- Το connection string (`mongodb+srv://...`) μπαίνει στη μεταβλητή `MONGODB_URI` του Render.

### 2. Backend: Render (Web Service)
| Ρύθμιση | Τιμή |
|---|---|
| Repository | `chiliaridisk/sports-team-manager` |
| Root Directory | `backend` |
| Build Command | `npm install --include=dev && npm run build` |
| Start Command | `npm start` |
| Plan | Free |
| Environment variables | `MONGODB_URI`, `JWT_SECRET` (η `PORT` δίνεται αυτόματα από το Render) |

Το `--include=dev` χρειάζεται ώστε να εγκατασταθούν τα devDependencies (TypeScript και τα types) που απαιτεί το `tsc` στο build.

### 3. Frontend: Vercel
| Ρύθμιση | Τιμή |
|---|---|
| Repository | `chiliaridisk/sports-team-manager` |
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Environment variable | `VITE_API_URL=https://sports-team-manager.onrender.com/api` |

- Οι μεταβλητές `VITE_*` ενσωματώνονται στο bundle κατά το build, άρα αν αλλάξουν χρειάζεται νέο deploy.
- Το `frontend/vercel.json` έχει rewrite όλων των διαδρομών στο `index.html`, ώστε το refresh (F5) σε σελίδες του React Router να μη δίνει 404.
- Το backend χρησιμοποιεί `cors()`, επειδή frontend και backend βρίσκονται σε διαφορετικά domains.

## Τεκμηρίωση API

Το Swagger UI είναι διαθέσιμο στο `/api-docs` (τοπικά `http://localhost:5000/api-docs`). Για τα προστατευμένα endpoints πάτα **Authorize** και βάλε το JWT που παίρνεις από το `POST /api/auth/login`.

Κύρια endpoints: `/api/auth`, `/api/players`, `/api/trainings`, `/api/tasks`, `/api/matches`, `/api/stats`.

## Γνωστοί περιορισμοί

- Η δημιουργία παίκτη γίνεται σε δύο κλήσεις (`POST /auth/register` και μετά `POST /players`). Αν η δεύτερη αποτύχει (π.χ. φανέλα που υπάρχει ήδη), μένει ορφανός λογαριασμός χρήστη.
- Ο χώρος της προπόνησης είναι ελεύθερο κείμενο και δεν υπάρχει αποθηκευμένη λίστα γηπέδων.
- Δεν υπάρχουν αυτοματοποιημένα τεστ.
- Στο free plan του Render ο server «κοιμάται» μετά από αδράνεια και το πρώτο request αργεί.