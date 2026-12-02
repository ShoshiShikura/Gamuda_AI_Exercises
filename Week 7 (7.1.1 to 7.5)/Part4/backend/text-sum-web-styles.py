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

# Each summary style = one instruction. Change or add styles here.
SUMMARY_STYLES = {
    "concise": "Write a concise summary in 2-3 sentences.",
    "bullet_points": "Summarize as 5-7 short bullet points. One idea per bullet.",
    "key_takeaways": "List the 3 most important takeaways. Start each with a bold short title, then one sentence.",
    "qa": "Summarize as a Q&A. Write 4 questions a reader would ask, each followed by a short answer.",
    "eli5": "Explain the page in simple words, as if to a 10 year old. Max 4 sentences.",
}

for style, instruction in SUMMARY_STYLES.items():
    response = chain.invoke([
        HumanMessage(content=f"{instruction}\n\nPage: {URL}")
    ])
    print(f"\n===== {style} =====")
    print(response)
