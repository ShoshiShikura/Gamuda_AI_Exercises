def celsius_to_fahrenheit():
    try:
    	celsius = float(input("Enter the temperature in Celsius: "))
    	fahrenheit = (celsius * 9/5) + 32
    	print(f"The temperature in Fahrenheit is: {fahrenheit}")
    except ValueError:
    	print("Invalid input. Please enter a valid number.")
celsius_to_fahrenheit()