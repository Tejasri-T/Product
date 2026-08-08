from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine

db_url = "postgresql://postgres:tejasri@localhost:5432/fastapi_products"  # Replace with your actual database URL
engine = create_engine(db_url) 

session = sessionmaker(autocommit=False, autoflush=False, bind=engine)