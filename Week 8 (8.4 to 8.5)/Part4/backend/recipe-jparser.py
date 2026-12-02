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

class Recipe(BaseModel):
    name: str = Field(description= "Name of the dish")
    cuisine: str = Field(description= "Cuisine or country of origin")
    prep_time_minutes: int = Field(description= "Preparation and cooking time in minutes")
    servings: int = Field(description= "Number of servings")
    ingredients: List[str] = Field(description= "List of ingredients with quantities")
    steps: List[str] = Field(description= "Ordered cooking steps")
    difficulty: str = Field(description= "One of: easy, medium, hard")

output_parser = JsonOutputParser(pydantic_object=Recipe)

chat_prompt = ChatPromptTemplate.from_messages(
    [
        (
            # The Prompting Guide
            "system",
            """You are a professional chef. Provide a recipe for the requested dish in the specified JSON format.
            Keep ingredients practical and steps clear and concise. Steps clarity is needed."""
        ),
        (
            # Your input | For example: What you put in the AI chatbot.
            "human",
            "{request}\n{format_instructions}"
        )
    ]
)

chain = chat_prompt | llm | output_parser

response = chain.invoke({
    "request": "Give me a recipe for nasi lemak.",
    "format_instructions": output_parser.get_format_instructions()
})

print("\nResponse:")
print(json.dumps(response, indent=4))
