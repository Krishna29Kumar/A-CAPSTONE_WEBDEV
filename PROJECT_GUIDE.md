# HabitHub ko samajhne ka guide (Hinglish)

## 1. HabitHub kya karta hai?

HabitHub aapko chhoti daily ya weekly habits banane, unka progress note karne, streak dekhne aur apni consistency samajhne mein help karta hai.

## 2. Folder structure

`client/` browser wala React app hai. `server/` Express API aur database logic hai. Root `package.json` dono ko ek command se chalata hai. `README.md` setup aur API ka reference hai.

## 3. Frontend aur backend

Frontend woh screen hai jise aap browser mein dekhte ho. Backend requests verify karta hai, rules apply karta hai aur MongoDB se data padhta/likhta hai.

## 4. MVC example

Model (`server/src/models/Habit.js`) habit ka database shape batata hai. Controller (`habitController.js`) create/list/update jaise kaam karta hai. Route (`habitRoutes.js`) URL ko controller se jodta hai. Middleware pehle login/role check karta hai.

## 5. React kaise use hota hai?

React UI ko components mein banata hai. `Dashboard`, `Habits`, `Analytics` alag pages hain; `HabitForm`, `StatCard` reusable components hain. State badalne par React relevant screen ko dobara render karta hai.

## 6. Context API

`AuthContext` signed-in user aur login/logout functions ko pages tak pahunchata hai. Isse har component ko user prop alag se pass karna nahi padta.

## 7. React Router

`App.jsx` URL paths ko pages se map karta hai. `/app` ke andar private routes hain. Admin routes role check ke baad hi render hote hain.

## 8. Frontend se backend call

`client/src/services/api.js` `fetch` chalata hai, JSON bhejta hai, access token attach karta hai aur session expired ho to refresh try karta hai.

## 9. Express request handling

Express request ko middleware chain se guzarta hai: security headers, CORS, JSON parsing, auth, route controller, aur aakhir mein error handler.

## 10–11. MongoDB aur Mongoose

MongoDB documents store karta hai. Mongoose JavaScript schema, validation, references aur queries deta hai. User, Habit aur CheckIn teen collections hain.

## 12. JWT authentication

Login ke baad server signed access token deta hai. Har protected request mein client `Authorization` header bhejta hai. Server signature/expiry verify karke user pehchanta hai.

## 13. Access token vs refresh token

Access token chhoti duration ka hota hai aur API calls mein use hota hai. Refresh token HttpOnly cookie mein hai; usse naya access token milta hai. Refresh token rotate hota hai aur database mein uska hash hi store hota hai.

## 14. Password hashing

Password ko bcrypt se hash karke save karte hain. Login par entered password ko hash ke against compare karte hain; asli password wapas nahi nikala ja sakta.

## 15–16. Protected routes aur admin role

`protect` middleware token verify karta hai. `adminOnly` role `admin` na hone par request rokta hai. Public registration role accept nahi karta; admin seed script se banta hai.

## 17–18. Habit aur check-in

Habit mein title, category, frequency aur target hota hai. Check-in batata hai kisi UTC calendar date ko kitni progress hui aur target complete hua ya nahi.

## 19. Duplicate check-in rokna

Database mein `{ habit, date }` compound unique index hai. API upsert karti hai; ek hi habit/date ka doosra record nahi banta, balki current progress update hota hai.

## 20. Streak calculation

Streak service completed dates ko sort karke consecutive days count karta hai. Aaj incomplete ho tab bhi kal tak active streak visible rehti hai. Longest streak history ka maximum run hai.

## 21–22. Analytics aur aggregation

Analytics endpoints daily check-ins ko overview, weekly aur monthly totals mein badalte hain. Admin category report ke liye MongoDB aggregation ka `$group` aur `$sort` use karta hai.

## 23. Admin dashboard

Admin endpoint totals, latest users, categories deta hai. User list search aur pagination support karti hai; activity detail us user ki habits aur recent check-ins dikhati hai.

## 24–25. UI badalna aur feature add karna

CSS variables aur `client/src/styles/global.css` se colors/layout badlein. Naya feature ke liye schema zaroorat ho to model update karein, service/controller/route banayein, phir frontend service aur page jodein.

## Run karne ke commands

`server/.env.example` ko `server/.env` banakar Mongo URI aur secrets bharein. Phir root se `npm run install:all` aur `npm run dev` chalayein. Browser `http://localhost:5173` par khulega.
