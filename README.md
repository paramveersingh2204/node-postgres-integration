# Postgres User Directory (Node.js & PostgreSQL)

A full-stack demonstration of integrating a relational database with an Express.js server. This project moves beyond in-memory storage to persistent data management.

## 🛠️ Tech Stack
* **Server:** Node.js / Express.js
* **Database:** PostgreSQL
* **Database Driver:** `pg` (node-postgres)
* **View Engine:** EJS

## 🚀 Technical Highlights
* **SQL Queries:** Implemented direct SQL queries for data retrieval and persistence.
* **Connection Pooling:** Configured a PostgreSQL pool to manage concurrent database connections efficiently.
* **Parameterized Queries:** Used $1 placeholders in SQL to prevent **SQL Injection**, demonstrating security awareness.
* **Controller-Query Architecture:** Separated SQL logic into a dedicated `queries.js` file for better maintainability.

## 💻 How to Run Locally
1. **Clone the repository**
2. **Install dependencies:** `npm install` and `npm install dotenv`
3. **Database Setup:** * Ensure PostgreSQL is running locally.
   * Create a database named `top_users`.
   * Create a table: `CREATE TABLE usernames (id SERIAL PRIMARY KEY, username TEXT);`
4. **Configure Connection:** Create a `.env` file in the root directory and add your database string:
`DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME`
5. **Start Server:** `node app.js`

## 📝 Learning Outcomes
Learned how to bridge the gap between a JavaScript environment and a relational database, focusing on data persistence and SQL security best practices.