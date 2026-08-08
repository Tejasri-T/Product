
from fastapi import Depends,FastAPI
from sqlalchemy.orm import Session
from models import Product
from database import session,engine
from fastapi.middleware.cors import CORSMiddleware

import db_models


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow requests from any origin
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],  # Allow all headers
)

db_models.Base.metadata.create_all(bind=engine)




def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()
    


 
# print(products)  # Print the products list to verify its contents
@app.get("/")
def greet():
    return ("Hello, welcome to the program!")

@app.get("/products")
def get_products(db:Session = Depends(get_db)):
    
    db_products = db.query(db_models.Product).all()
    
    return db_products

@app.get("/products/{product_id}")
def get_product_by_id(product_id: int,db:Session = Depends(get_db)):
    db_product = db.query(db_models.Product).filter(db_models.Product.id==product_id).first()
    return db_product  if db_product else "Product not found"
    

@app.post("/products")
def add_product(product: Product,db:Session = Depends(get_db)):
    db.add(db_models.Product(**product.model_dump()))
    db.commit()
    # db_products = db.query(db_models.Product).all()
    # print(db_products,**product.model_dump())
    return product

@app.put("/products")
def update_product(product_id: int, updated_product: Product, db: Session = Depends(get_db)):
    db_product = db.query(db_models.Product).filter(db_models.Product.id==product_id).first()
    
    if db_product:
        db_product.name = updated_product.name
        db_product.description = updated_product.description
        db_product.price = updated_product.price
        db_product.quantity = updated_product.quantity
        
        db.commit()
        return "Product updated successfully"
    else:
        return "Product not found"


@app.delete("/products")
def delete_product(product_id:int, db: Session = Depends(get_db)):
    
    db_product = db.query(db_models.Product).filter(db_models.Product.id==product_id).first()
        
    if db_product:
        db.delete(db_product)
        
        db.commit()
        return "Product deleted successfully"
    else:
        return "Product not found"
    
    
