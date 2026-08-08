from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from app.core.config import  DATABASE_URL
engine= create_engine(DATABASE_URL)
SessionLocal=sessionmaker(
    bind=engine, #means this session should use this engine
    autoflush=False, #dont atomatically flush changes we will control when changes are sent
    autocommit=False #dont save atomatically I will decide when to save

)
Base=declarative_base()