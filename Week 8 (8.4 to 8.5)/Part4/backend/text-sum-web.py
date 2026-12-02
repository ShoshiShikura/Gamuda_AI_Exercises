import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.messages import HumanMessage
from langchain_core.output_parsers import StrOutputParser

#run in py

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)

llm_with_url = llm.bind_tools([{"url_context": {}}])
URL = "https://studio2am.co/"

chain = llm_with_url | StrOutputParser()

response = chain.invoke([
    HumanMessage(content=f"Write a concise summary of this page: {URL}")
])

print(response)
