todos = []
completed_tasks = []

# todos.append("Learn Python")
# todos.append("Practise Coding")
# todos.append("Take a break")
completed_tasks.append("Sleep")
completed_tasks.append("Eat")
completed_tasks.append("KFC")

def display_list():
    # ***Display both to-do and completed task lists with counts***
    # pendingList = enumerate(todos)
    # doneList = enumerate(completed_tasks)
    # print(f"Pending Tasks: {list(pendingList)}")
    # print(f"Pending Tasks: {list(doneList)}")
    for index, task in enumerate(todos, 1):
        if(not todos):
            print(f"{index}. {task}")
        else:
            print("No task yet.")

    # for index, task in enumerate(completed_tasks, 1):
    #     print(f"{index}. {task}")

def add_task():
    choice = input("Enter New Task: ")
    todos.append(choice)

def complete_task():
    for index, task in enumerate(todos, 1):
        print(f"{index}. {task}")

    choice = int(input(f"Enter Which Task to Mark as Complete: "))
    todos.pop(choice-1)
    completed_tasks.append(choice)
    print(f"{choice} is now moved to completed tasks")

def display_menu():
    print("\n\n\n========================\n")
    print("INTERACTIVE TASK MANAGER\n")
    print("========================\n")
    print("1. View To-Do List")
    print("2. Add New Task")
    print("3. Mark Complete Task")
    print("4. Exit")
    print("\n========================\n")
    

# display_menu()
# display_list()
running = True
while running:
    display_menu()
    choice = int(input("Enter your option (1-4): "))
    if choice == 1:
        display_list()
    elif choice == 2:
        add_task()
    elif choice == 3:
        complete_task()
    elif choice == 4:
        running = False
    else:
        print("Invalid choice. Please try again.")