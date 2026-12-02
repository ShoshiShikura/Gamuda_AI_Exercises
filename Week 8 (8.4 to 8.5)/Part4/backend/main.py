import os
from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import FewShotPromptTemplate, PromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

examples = [
    {"review": "Great quality for reasonable price. Excellent!", "sentiment": "Positive"},
    {"review": "The beans were stale and bitter. Disappointing", "sentiment": "Negative"},
    {"review": "Standard medium roast coffee. Nothing special", "sentiment": "Neutral"}
]

example_prompt = PromptTemplate(
    input_variables=["review", "sentiment"],
    template="Coffee Review: {review}\nSentiment: {sentiment}"
)

prompt = FewShotPromptTemplate(
    examples=examples,
    example_prompt=example_prompt,
    prefix="Analyze the coffee review sentiment.\nRespond with ONLY ONE WORD: Positive, Negative, Mixed, or Neutral\n",
    suffix="Coffee Review: {input}\nSentiment:",
    input_variables=["input"]
)

chain = prompt | llm | StrOutputParser()

app = FastAPI()


class Review(BaseModel):
    review: str


@app.post("/api/sentiment")
async def analyze_sentiment(body: Review):
    response = await chain.ainvoke({"input": body.review})
    return {"sentiment": response.strip()}
