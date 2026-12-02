import os, json
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field
from typing import List

#run in py

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)

# One Pydantic model per document type
class Resume(BaseModel):
    full_name: str = Field(description= "Candidate's full name")
    email: str = Field(description= "Contact email")
    skills: List[str] = Field(description= "List of key skills")
    years_experience: float = Field(description= "Total years of work experience")
    last_job_title: str = Field(description= "Most recent job title")
    education: List[str] = Field(description= "Degrees and institutions")

class FinancialReport(BaseModel):
    company: str = Field(description= "Company name")
    period: str = Field(description= "Reporting period, e.g. Q3 2025")
    revenue: float = Field(description= "Total revenue in millions USD")
    net_income: float = Field(description= "Net income in millions USD")
    key_risks: List[str] = Field(description= "Main risks mentioned")
    outlook: str = Field(description= "One of: positive, neutral, negative")

class AcademicPaper(BaseModel):
    title: str = Field(description= "Title of the paper")
    authors: List[str] = Field(description= "List of authors")
    research_question: str = Field(description= "Main research question or objective")
    methodology: str = Field(description= "Short summary of the method used")
    key_findings: List[str] = Field(description= "Main findings or results")
    keywords: List[str] = Field(description= "Keywords for the paper")

# Each use case: (model, system prompt, sample document)
DOCUMENT_TYPES = {
    "resume": (
        Resume,
        """You are an expert recruiter. Extract candidate details from the resume text in the specified JSON format.
        Only use facts in the text. Do not invent skills or dates.""",
        """Aisyah Rahman | aisyah.rahman@example.com
        Senior Data Analyst at BrightMart (2021-present). Data Analyst at KopiTech (2018-2021).
        Skills: Python, SQL, Tableau, A/B testing. BSc Statistics, Universiti Malaya."""
    ),
    "financial_report": (
        FinancialReport,
        """You are a financial analyst. Extract the key figures from the report text in the specified JSON format.
        Convert all money values to millions USD. Judge the outlook only from the wording of the report.""",
        """Nusantara Foods Q3 2025: revenue reached USD 482.5 million, up 6% year on year.
        Net income was USD 51.2 million. Management warned of rising palm oil costs and currency swings,
        but expects steady demand through next year."""
    ),
    "academic_paper": (
        AcademicPaper,
        """You are a research assistant. Summarize the paper abstract in the specified JSON format.
        Keep each field short and neutral. Do not add claims that are not in the abstract.""",
        """Title: Sleep Duration and Exam Performance in University Students. Authors: L. Tan, M. Okafor.
        We surveyed 1,200 students and compared self-reported sleep with exam scores using regression.
        Students sleeping 7-8 hours scored 9% higher than those sleeping under 5 hours.
        Keywords: sleep, academic performance, higher education."""
    ),
}

def parse_document(doc_type: str, text: str) -> dict:
    model, system_prompt, _ = DOCUMENT_TYPES[doc_type]
    output_parser = JsonOutputParser(pydantic_object=model)
    chat_prompt = ChatPromptTemplate.from_messages(
        [
            ("system", system_prompt),
            ("human", "{request}\n{format_instructions}")
        ]
    )
    chain = chat_prompt | llm | output_parser
    return chain.invoke({
        "request": text,
        "format_instructions": output_parser.get_format_instructions()
    })

for doc_type, (_, _, sample) in DOCUMENT_TYPES.items():
    print(f"\nResponse ({doc_type}):")
    print(json.dumps(parse_document(doc_type, sample), indent=4))
