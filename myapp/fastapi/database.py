from sqlalchemy import create_engine

DATABASE_URL = "mysql+pymysql://root:jaga_1117@localhost:3306/batch"

engine = create_engine(DATABASE_URL)

try:
    conn = engine.connect()
    print("Database Connected Successfully!")
    conn.close()
except Exception as e:
    print(e)