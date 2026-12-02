import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import FewShotPromptTemplate, PromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

examples = [
    {"message": "Thanks so much, the agent fixed my issue in minutes!", "sentiment": "Positive"},
    {"message": "This is the third time my order arrived damaged. Unacceptable.", "sentiment": "Negative"},
    {"message": "Can you tell me what your return window is?", "sentiment": "Neutral"},
    {"message": "Support was friendly, but my refund still hasn't arrived after two weeks.", "sentiment": "Mixed"},
    {"message": "Great, another delay. Love waiting.", "sentiment": "Negative"},
    {"message": "Thank you for the reply, though this doesn't solve my problem.", "sentiment": "Mixed"},
    {"message": "I'd like to update the shipping address on order 4521.", "sentiment": "Neutral"},
    {"message": "Fantastic service, the replacement arrived a day early!", "sentiment": "Positive"},
]

example_prompt = PromptTemplate(
    input_variables=["message", "sentiment"],
    template="Customer Message: {message}\nSentiment: {sentiment}"
)

prompt = FewShotPromptTemplate(
    examples=examples,
    example_prompt=example_prompt,
    prefix="Classify the sentiment of the customer support message. Watch for sarcasm.\nRespond with ONLY ONE WORD: Positive, Negative, Mixed, or Neutral\n",
    suffix="Customer Message: {input}\nSentiment:",
    input_variables=["input"]
)

chain = prompt | llm | StrOutputParser()

print("Support Message Sentiment Analyzer (type 'quit' to exit)")
while True:
    message = input("Enter customer message: ").strip()
    if not message:
        continue
    if message.lower() == 'quit':
        break
    try:
        response = chain.invoke({"input": message})
        print(response.strip())
    except Exception as e:
        print(f"Error: {e}")

print("\nProgram ended.")
