import os
import time
from dotenv import load_dotenv
from pymongo import MongoClient
from langchain_core.documents import Document
from langchain_text_splitters import CharacterTextSplitter
from langchain_mongodb import MongoDBAtlasVectorSearch
from embeddings import embeddings

#run in py

load_dotenv()
MONGODB_URI = os.getenv("MONGODB_ATLAST_CLUSTER_URI")

# Connect to MongoDB
client = MongoClient(MONGODB_URI)
DB_NAME = "test_db"
COLLECTION_NAME = "test_collection"
ATLAST_VECTOR_SEARCH_INDEX_NAME = "text-index-1"
MONGODB_COLLECTION = client[DB_NAME][COLLECTION_NAME]

vector_store = MongoDBAtlasVectorSearch(
    collection=MONGODB_COLLECTION,
    embedding=embeddings,
    index_name=ATLAST_VECTOR_SEARCH_INDEX_NAME,
    relevance_score_fn="cosine",
)

# Start clean: re-embed everything on each run
MONGODB_COLLECTION.delete_many({})
print("Previous documents cleared")

# Load the text file as one Document
def load_text_document(file_path: str) -> list[Document]:
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()
    return [Document(page_content=text, metadata={"source": file_path})]

# Split the text into chunks
text_docs = load_text_document("facts.txt")  # change to your text file
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
docs = text_splitter.split_documents(text_docs)
print(f"Total chunks: {len(docs)}")

# Add in batches; wait and retry on errors
BATCH_SIZE = 50
for i in range(0, len(docs), BATCH_SIZE):
    batch = docs[i:i + BATCH_SIZE]
    for attempt in range(5):
        try:
            vector_store.add_documents(batch)
            break
        except Exception as e:
            wait = 15 * 2 ** attempt
            print(f"Retry in {wait}s: {e}")
            time.sleep(wait)
    time.sleep(60)
client.close()

