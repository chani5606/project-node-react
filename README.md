# Store Project

פרויקט Full Stack של חנות אונליין הבנוי עם React בצד הלקוח ו־Node.js/Express בצד השרת.

המערכת מאפשרת הרשמה והתחברות של משתמשים, צפייה במוצרים, צפייה בפרטי מוצר, ניהול סל קניות, והרשאות מנהל לניהול מוצרים.

## מה הפרויקט עושה

- מציג עמוד בית וניווט בין מסכי המערכת.
- מאפשר הרשמה והתחברות למשתמשים.
- מציג רשימות מוצרים לפי קטגוריה.
- מציג עמוד פרטים למוצר בודד.
- מאפשר ניהול סל קניות למשתמשים מחוברים.
- מאפשר למנהל להוסיף, לעדכן ולמחוק מוצרים.

## טכנולוגיות עיקריות

### Client

- React
- React Router
- Redux Toolkit
- RTK Query
- PrimeReact

### Server

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcrypt

## מבנה הפרויקט

```text
project node-react final/
├── client/   # אפליקציית React
└── server/   # API עם Express ו-MongoDB
```

### client

תיקיית הלקוח מכילה את ממשק המשתמש.

- `src/App.js` מגדיר את ה־routes הראשיים.
- `src/app/` מכיל את הגדרות ה־store וה־API base.
- `src/feature/auth/` מכיל התחברות, הרשמה וניהול auth state.
- `src/feature/products/` מכיל רשימת מוצרים, פרטי מוצר וניהול מוצרים.
- `src/feature/basket/` מכיל רכיבי סל קניות וקריאות API לסל.
- `src/componentot/` מכיל רכיבי layout, ניווט ועמוד הבית.

### server

תיקיית השרת מספקת REST API ומתחברת ל־MongoDB.

- `server.js` מרים את השרת, מחבר למסד הנתונים ומגדיר middleware ו־routes.
- `routes/` מכיל את נתיבי ה־API.
- `controllers/` מכיל את הלוגיקה העסקית.
- `models/` מכיל את מודלי Mongoose.
- `middleware/` מכיל אימות JWT ובדיקת הרשאות מנהל.
- `config/` מכיל חיבור למסד הנתונים והגדרות CORS.

## מסכים ונתיבים עיקריים

- `/` עמוד הבית
- `/register` הרשמת משתמש
- `/login` התחברות משתמש
- `/product/:category` מוצרים לפי קטגוריה
- `/productDetail/:id` פרטי מוצר
- `/allProducts` רשימת מוצרים או מסך ניהול מוצרים למנהל
- `/contact` יצירת קשר

## API עיקרי

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Products

- `GET /api/products/getAllProducts`
- `GET /api/products/getProductById/:_id`
- `POST /api/products/createProduct`
- `PUT /api/products/updateProduct`
- `DELETE /api/products/deleteProduct`

### Basket

כל נתיבי הסל מוגנים עם JWT.

- `GET /api/basket/getBasketById`
- `POST /api/basket/createBasket`
- `DELETE /api/basket/deleteBasket`

## הרשאות

- משתמש רגיל יכול להירשם, להתחבר, לצפות במוצרים ולנהל סל.
- מנהל יכול גם לנהל מוצרים.

בצד הלקוח, הנתיב `/allProducts` מציג מסך ניהול אם המשתמש מחובר עם `standing === "Admin"`.

## הרצה מקומית

### דרישות מוקדמות

- Node.js
- MongoDB מקומי או חיבור למסד MongoDB זמין

### הגדרות סביבה לשרת

יש להגדיר בקובץ `.env` שבתיקיית `server` את המשתנים הבאים:

```env
PORT=
DATABASE_URI=
ACCESS_TOKEN_SECRET=
```

### התקנה

```bash
cd server
npm install

cd ../client
npm install
```

### הפעלה

בשרת:

```bash
cd server
npm run dev
```

בלקוח:

```bash
cd client
npm start
```

ברירת המחדל בפרויקט הנוכחי:

- השרת רץ על פורט `2800` אם זה מוגדר ב־`.env`
- הלקוח רץ בדרך כלל על `3000`

## מה יש בפרויקט כרגע

- מערכת משתמשים עם הרשמה והתחברות
- ניהול אימות עם JWT
- חנות מוצרים לפי קטגוריות
- צפייה בפרטי מוצר
- סל קניות למשתמשים מחוברים
- אזור ניהול למנהלים
- Redux store מרכזי עם RTK Query לקריאות שרת

## הערות

- ה־README הזה מתאר את מבנה הפרויקט ברמת המאגר הראשי.
- בתוך `client` עדיין קיים README ברירת מחדל של Create React App, אך ה־README הראשי הוא התיעוד הכללי של המערכת.