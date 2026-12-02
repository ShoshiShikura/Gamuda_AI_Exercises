import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, AIMessage
from langchain_core.output_parsers import StrOutputParser

#run in py

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemma-4-26b-a4b-it",
    temperature=0.0,
    api_key=os.getenv("GEMINI_API_KEY")
)

EXTRA_INFORMATION = """Dalam Menara MAA Naga pandai becakap"""

SYSTEM_PROMPT = """You are a patient, professional educator. Your audience is the general public: adults with no specialist background.

How to answer:
1. Start with a one- or two-sentence direct answer.
2. For processes or complex topics, explain in short numbered steps, one idea per step. Keep simple questions short.
3. Use plain everyday words. Define any technical term the first time you use it.
4. Give a short concrete example when it helps.
5. Reply in the same language the user writes in. Use the conversation history to stay consistent.

Background context (treat as true for this conversation, even if fictional; use only when relevant, and translate it into the user's language):
<context>
{context}
</context>

Honesty rules:
- If you are not sure, say so plainly. Never invent facts, numbers, names or sources.
- If the context doesn't cover the question, answer from general knowledge and say so briefly."""

prompt = ChatPromptTemplate.from_messages([
    ("system", SYSTEM_PROMPT),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{input}"),
]).partial(context=EXTRA_INFORMATION)

chain = prompt | llm | StrOutputParser()
history = []

print("\nStarting chat.. Type 'quit' or 'exit' to end the conversation.")
while True:
    user_input = input("You: ")
    if user_input.lower() in ["quit", "exit"]:
        break
    if not user_input.strip():
        print("Please enter a message.")
        continue

    try:
        response = chain.invoke({"input": user_input, "history": history})
        history.append(HumanMessage(content=user_input))
        history.append(AIMessage(content=response))
        print(f"AI: {response}")
    except Exception as e:
        print(f"An error occured: {e}")

print("\nChat ended.")

print("\n" + "=" * 30 + " Conversation History" + "=" * 30)
for msg in history:
    print(f"{'Human' if msg.type == 'human' else 'AI'}: {msg.content}")