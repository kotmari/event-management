## 📅 EventConnect — Smart Event Management System

Сучасна платформа для створення подій та управління учасниками. Основна фішка проекту — можливість приєднатися до події за унікальним секретним посиланням без необхідності обов'язкової реєстрації для гостей (RSVP).

### 🚀 Стек технологій

 Фреймворк: Next.js 16 (App Router)  
 Стилізація: Tailwind CSS  
 Компоненти: Shadcn UI  
 База даних: Neon Serverless PostgreSQL  
 ORM: Prisma  
 Авторизація: Neon Auth (Identity Platform)  
 Мова: TypeScript  

### ✨ Ключові можливості

   Neon Auth Integration: Надійна авторизація користувачів (власників подій).  
   Dashboard: Керування власними подіями, перегляд статистики "Піду / Можливо / Не піду".  
   Secret Invite Links: Генерація унікальних токенів (crypto.randomUUID) для кожної події. Посилання з токеном дозволяє гостям проходити опитування (RSVP) анонімно.  
   Real-time RSVP: Список учасників оновлюється миттєво після отримання відповіді.  
   Security: Middleware захищає приватні маршрути дешборду, залишаючи сторінки запрошень публічними.  
   Copy-to-Clipboard: Зручний інтерфейс для копіювання інвайт-посилань.  

### 🛠 Налаштування проекту

1. Клонуйте репозиторій:  
           `git clone https://github.com/your-username/event-connect.git`

2. Встановіть залежності:  
   npm install

3. Налаштуйте змінні середовища (.env):
   Створіть файл .env у корені проекту та додайте ваші дані з Neon Console:
         
         - База даних Neon
            DATABASE_URL="postgres://user:password@something.neon.tech/neondb?sslmode=verify-full"
            
         - Neon Auth
            NEON*AUTH_BASE_URL="http://localhost:3000"
            NEON_AUTH_COOKIE_SECRET="ваш*секрет*із*консолі_neon"

         - Публічна URL для генерації посилань
            NEXT_PUBLIC_APP_URL="http://localhost:3000"

4. Синхронізація бази даних (Prisma):  
   npx prisma generate

5. Запустіть:  
 npm run dev
