import os
from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import CommaSeparatedListOutputParser

#run in py

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)

output_parser = CommaSeparatedListOutputParser()

chat_prompt = ChatPromptTemplate.from_messages(
    [
        (
            # The Prompting Guide
            "system",
            "You are a helpful assistant."
        ),
        (
            # Your input | For example: What you put in the AI chatbot.
            "human",
            "{request}\n{format_instructions}"
        )
    ]
)

chain = chat_prompt | llm | output_parser

ai_msg = chain.invoke(
    {
        "request": "Give me 5 characteristics of a cat.",
        "format_instructions": output_parser.get_format_instructions()
    }
)

print(output_parser.get_format_instructions())
print("\n")
print(ai_msg)

# app = FastAPI()

# class Review(BaseModel):
#     review: str

# @app.post("/api/sentiment")
# async def analyze_sentiment(body: Review):
#     response = await chain.ainvoke({"input": body.review})
#     return {"sentiment": response.strip()}
