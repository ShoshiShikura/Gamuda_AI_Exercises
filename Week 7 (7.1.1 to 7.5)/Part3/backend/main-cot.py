import os
from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import FewShotPromptTemplate, PromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash", api_key=GEMINI_API_KEY)

prompt_template = """
Question: 11 factories can make 22 cars per hour. How much tmie would it take 22 factories to make 88 cars?
Answer: Let me solve this step by step:
1. A factory can make 22/11=2 cars per hour.
2. 22 factories can make 22*2=44 cars per hour.
3. Making 88 cars would take 88/44=2 hours.

Question: {question}
Answer: Let me solve this step by step:
"""

prompt = PromptTemplate(
    input_variables=["question"],
    template=prompt_template
)

chain = prompt | llm | StrOutputParser()

app = FastAPI()


class Problem(BaseModel):
    problem: str


@app.post("/api/solve")
async def solve_math_problem(body: Problem):
    response = await chain.ainvoke({"question": body.problem})
    return {"solution": response}