
import asyncio
from sqlalchemy import text
from database.connection import engine

async def test_connection():
    try:
        async with engine.connect() as conn:
            result = await conn.execute(
                text("SELECT current_database(), current_user")
            )

            database, user = result.one()

            print("Connected to database:", database)
            print("Logged in as user:", user)
            print("DATABASE CONNECTION SUCCESSFUL")

    except Exception as error:
        print("DATABASE CONNECTION FAILED")
        print(type(error).__name__, error)

    finally:
        await engine.dispose()


asyncio.run(test_connection())