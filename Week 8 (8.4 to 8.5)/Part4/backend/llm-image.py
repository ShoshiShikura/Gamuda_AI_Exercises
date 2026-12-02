import os, base64
from fastapi import FastAPI, File, UploadFile, HTTPException
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from dotenv import load_dotenv
from typing import Dict

#uvicorn llm-image:app --reload

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)

app = FastAPI()

def encode_image(image_content: bytes) -> str:
    return base64.b64encode(image_content).decode()

@app.post("/api/analyze-image")
async def analye_image(file: UploadFile = File(...)) -> Dict[str, str]:

    if not file.content_type or file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(status_code=400, detail="Invalid or missing file type. Only JPEG and PNG are allowed.")

    contents = await file.read()

    if len(contents) > 10_000_000:
        raise HTTPException(status_code=400, detail="File too large. Maximum size is 10MB.")

    image = encode_image(contents)

    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are a nutrition expert capable of analyzing food images and providing detailed nutritional advice."),
        ("human", [
            {
                "type": "text",
                "text": """Analyze the image and provide a comprehensive nutritional breakdown and health advice. Follow these steps:
                    1. FOOD IDENTIFICATION
                    - Identify all food items visible in the image
                    - Estimate the portion sizes for each item
                    - Note any visible ingredients or components

                    2. NUTRITIONAL BREAKDOWN (TABULATED FORMAT)
                    Create a comprehensive nutritional information table in markdown format that includes:
                    - Calories and energy content
                    - Macronutrients (Total Fat, Saturated Fat, Trans Fat, Cholesterol, Sodium, Total Carbohydrates, Dietary Fiber, Sugars, Protein)
                    - Key micronutrients (Vitamins and Minerals such as Vitamin D, Calcium, Iron, Potassium, and any other relevant nutrients)
                    - Include amounts per serving and percentage of Daily Values where applicable

                    3. HEALTH ASSESSMENT
                    - Evaluate the overall healthiness of the meal
                    - Identify potential health benefits
                    - Point out any nutritional concerns or deficiencies
                    - Note allergens or dietary restrictions (if applicable)

                    4. RECOMMENDATIONS
                    - Suggest improvements to make the meal healthier
                    - Recommend complementary foods to balance nutrition
                    - Provide portion control advice if needed
                    - Offer alternative preparation methods if applicable
                """
            },
            {
                "type": "image_url",
                "image_url": {
                    "url": f"data:{file.content_type};base64,{image}",
                },
            },
        ]),
    ])

    try:
        chain = prompt | llm | StrOutputParser()
        res = await chain.ainvoke({})
    except Exception as e:
        print(str(e))
        raise HTTPException(status_code=500, detail="An error occured while analyzing the image.")

    return {"analysis": res}

# 1. Identify every food and drink item visible in the image, and estimate the portion size of each.
# 2. Estimate the total calories and the macronutrients (protein, carbohydrates, fat, fibre, sugar) for the whole meal, as a short table.
# 3. Note key vitamins and minerals the meal provides, and any notable nutritional gaps.
# 4. Rate the overall healthiness of the meal from 1 to 10 and explain the rating briefly.
# 5. Give 3 practical, actionable suggestions to make the meal healthier.
# 6. Mention common allergens or dietary considerations (e.g. gluten, dairy, nuts, vegan suitability) that may apply.
# If the image does not contain food, say so and do not attempt a nutritional analysis.
# Keep the response clear, well structured, and under 300 words.