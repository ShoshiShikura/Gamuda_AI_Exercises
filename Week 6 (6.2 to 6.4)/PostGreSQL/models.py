from database import Base
from sqlalchemy import Column, Integer, String

class Books(Base):
    _tablename_ = "books"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    author = Column(String)
    published_year = Column(Integer)