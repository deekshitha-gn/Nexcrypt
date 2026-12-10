from sqlalchemy import text

from database.connection import engine

with engine.connect() as conn:
    print("Connected to database:", conn.execute(text("SELECT current_database()")).scalar())
    print("Logged in as user    :", conn.execute(text("SELECT current_user")).scalar())

print("DATABASE CONNECTION SUCCESSFUL")