# HabitHub Viva Questions and Simple Answers

1. **HabitHub kya hai?** — Habits track karne, check-ins, streaks aur progress dekhne ka web app.
2. **React ka role kya hai?** — Browser UI ko reusable components mein banata hai.
3. **Vite kyun use hua?** — React development server aur production build ke liye.
4. **SPA ka matlab?** — Page reload kiye bina app ke views badal sakte hain.
5. **React Router kya karta hai?** — URL ke hisaab se page/component dikhata hai.
6. **Context API kyun?** — Login state ko kai components ke saath share karne ke liye.
7. **API service kya karti hai?** — HTTP requests, JSON aur access token handling ko centralize karti hai.
8. **Express kya hai?** — Node.js par HTTP routes aur middleware banane ka framework.
9. **Middleware kya hota hai?** — Request aur controller ke beech chalne wala function.
10. **MVC ka full form?** — Model, View, Controller.
11. **HabitHub mein Model kya hai?** — Mongoose schema, jaise Habit ya User.
12. **Controller kya karta hai?** — Request process karke response bhejta hai.
13. **Route kya karta hai?** — HTTP method/URL ko controller se map karta hai.
14. **MongoDB kya hai?** — Document-based database.
15. **Mongoose kya hai?** — MongoDB ke liye schema aur query library.
16. **Habit collection mein kya rakha jata hai?** — User-owned habit, target, schedule aur archive status.
17. **CheckIn kya record karta hai?** — Habit/date par progress aur completion.
18. **CRUD ka matlab?** — Create, Read, Update, Delete.
19. **JWT kya hai?** — Signed token jo identity/claims ko safely represent karta hai.
20. **Access token ka use?** — Protected API requests authorize karna.
21. **Refresh token ka use?** — Naya access token lena bina dobara login ke.
22. **HttpOnly cookie kyun?** — Browser JavaScript refresh token read nahi kar sake.
23. **Refresh rotation kya hai?** — Refresh par purana token replace karke naya token issue karna.
24. **Password plaintext kyun nahi?** — Database leak hone par asli passwords expose ho sakte hain.
25. **bcrypt kya karta hai?** — Password ka slow one-way hash banata hai.
26. **Protected route kya hai?** — Login/token check ke baad hi API allow hoti hai.
27. **Admin authorization kaise hota hai?** — Valid login ke baad role `admin` verify hota hai.
28. **Public signup admin kyun nahi bana sakta?** — Signup controller role field ignore karke default user role rakhta hai.
29. **Duplicate check-ins kaise roke?** — Habit/date unique compound index aur upsert se.
30. **Streak kaise calculate hoti hai?** — Consecutive completed eligible dates ko count karke.
31. **Aaj check-in nahi kiya to streak tootegi?** — Aaj incomplete ho to kal tak ki active streak retain hoti hai.
32. **Aggregation kya hai?** — MongoDB pipeline jo records ko group/summarize karti hai.
33. **Admin category stats kaise milte hain?** — `$group` category par habits count karta hai.
34. **Pagination kyun?** — User list ko manageable pages mein laane ke liye.
35. **CORS kya control karta hai?** — Kaunse browser origins API ko call kar sakte hain.
36. **Helmet kyun?** — Common security-related HTTP headers set karta hai.
37. **Rate limit kyun?** — Bahut zyada repeated requests ko limit karne ke liye.
38. **Archive aur delete mein farq?** — Archive habit ko hide karta hai, delete data remove karta hai.
39. **Analytics chart kahan se aata hai?** — Backend response ko Recharts components visualize karte hain.
40. **MongoDB ke bina kya chalega?** — Frontend build aur pure streak service unit tests; data APIs ko DB chahiye.
