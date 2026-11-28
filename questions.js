const questions = [

    // ==========================================
    // PYTHON INHERITANCE (Q1–Q25)
    // Single, Multiple and Multilevel Inheritance
    // ==========================================

    // ==========================================
    // EASY LEVEL (Q1–Q8)
    // Single Inheritance
    // ==========================================

    {
        question: "What is inheritance in Python?",
        options: [
            "Creating multiple functions",
            "Acquiring properties and methods of another class",
            "Creating variables inside a function",
            "Deleting a class"
        ],
        answer: 1
    },
    {
        question: "Which of the following represents single inheritance?",
        options: [
            "class B(A):",
            "class B(A, C):",
            "class B:",
            "class B extends A:"
        ],
        answer: 0
    },
    {
        question: "What will be the output?\n\nclass A:\n def show(self):\n  print('Parent Class')\n\nclass B(A):\n pass\n\nobj = B()\nobj.show()",
        options: [
            "Child Class",
            "Parent Class",
            "None",
            "Error"
        ],
        answer: 1
    },
    {
        question: "What is the parent class also known as?",
        options: [
            "Derived class",
            "Child class",
            "Base class",
            "Object class"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass Animal:\n def sound(self):\n  print('Animal Sound')\n\nclass Dog(Animal):\n pass\n\nd = Dog()\nd.sound()",
        options: [
            "Dog Sound",
            "Animal Sound",
            "Error",
            "None"
        ],
        answer: 1
    },
    {
        question: "Which class inherits the properties of another class?",
        options: [
            "Parent class",
            "Base class",
            "Child class",
            "Main class"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass A:\n x = 10\n\nclass B(A):\n y = 20\n\nobj = B()\nprint(obj.x + obj.y)",
        options: [
            "10",
            "20",
            "30",
            "Error"
        ],
        answer: 2
    },
    {
        question: "Which keyword is used to access the parent class methods?",
        options: [
            "parent",
            "this",
            "super()",
            "base"
        ],
        answer: 2
    },

    // ==========================================
    // MEDIUM LEVEL (Q9–Q17)
    // Multiple Inheritance
    // ==========================================

    {
        question: "What is multiple inheritance in Python?",
        options: [
            "One child class inherits from multiple parent classes",
            "One parent class inherits from multiple child classes",
            "A class contains multiple objects",
            "A function contains multiple arguments"
        ],
        answer: 0
    },
    {
        question: "Which is the correct syntax for multiple inheritance?",
        options: [
            "class C(A, B):",
            "class C(A):",
            "class C extends A, B:",
            "class C(A + B):"
        ],
        answer: 0
    },
    {
        question: "What will be the output?\n\nclass A:\n def showA(self):\n  print('Class A')\n\nclass B:\n def showB(self):\n  print('Class B')\n\nclass C(A, B):\n pass\n\nobj = C()\nobj.showA()\nobj.showB()",
        options: [
            "Class A",
            "Class B",
            "Class A Class B",
            "Error"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass A:\n x = 5\n\nclass B:\n y = 10\n\nclass C(A, B):\n pass\n\nobj = C()\nprint(obj.x * obj.y)",
        options: [
            "15",
            "50",
            "5",
            "10"
        ],
        answer: 1
    },
    {
        question: "If two parent classes contain a method with the same name, which method is called first in class C(A, B)?",
        options: [
            "Class B method",
            "Class A method",
            "Both methods",
            "An error occurs"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass A:\n def display(self):\n  print('A')\n\nclass B:\n def display(self):\n  print('B')\n\nclass C(A, B):\n pass\n\nC().display()",
        options: [
            "A",
            "B",
            "A B",
            "Error"
        ],
        answer: 0
    },
    {
        question: "Which function is used to check whether one class is a subclass of another?",
        options: [
            "isinstance()",
            "type()",
            "issubclass()",
            "id()"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass A:\n def first(self):\n  print('Python')\n\nclass B:\n def second(self):\n  print('Programming')\n\nclass C(A, B):\n pass\n\nobj = C()\nobj.first()\nobj.second()",
        options: [
            "Python",
            "Programming",
            "Python Programming",
            "Error"
        ],
        answer: 2
    },
    {
        question: "What does MRO stand for in Python?",
        options: [
            "Method Return Object",
            "Multiple Runtime Operation",
            "Method Resolution Order",
            "Main Reference Object"
        ],
        answer: 2
    },

    // ==========================================
    // ADVANCED LEVEL (Q18–Q25)
    // Multilevel Inheritance
    // ==========================================

    {
        question: "What is multilevel inheritance?",
        options: [
            "A class inherits from two parent classes",
            "A class inherits from a child class, forming an inheritance chain",
            "A class contains multiple functions",
            "A class has no parent class"
        ],
        answer: 1
    },
    {
        question: "Which of the following represents multilevel inheritance?",
        options: [
            "class B(A):",
            "class C(A, B):",
            "class C(B): where B inherits A",
            "class A:"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass A:\n def showA(self):\n  print('A')\n\nclass B(A):\n def showB(self):\n  print('B')\n\nclass C(B):\n def showC(self):\n  print('C')\n\nobj = C()\nobj.showA()\nobj.showB()\nobj.showC()",
        options: [
            "A B C",
            "C B A",
            "A C",
            "Error"
        ],
        answer: 0
    },
    {
        question: "What will be the output?\n\nclass A:\n x = 10\n\nclass B(A):\n y = 20\n\nclass C(B):\n z = 30\n\nobj = C()\nprint(obj.x + obj.y + obj.z)",
        options: [
            "30",
            "50",
            "60",
            "40"
        ],
        answer: 2
    },
    {
        question: "In multilevel inheritance, if class C inherits from class B and class B inherits from class A, which class is the indirect parent of C?",
        options: [
            "Class B",
            "Class A",
            "Both A and B are direct parents",
            "None"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass A:\n def display(self):\n  print('Grandparent')\n\nclass B(A):\n pass\n\nclass C(B):\n pass\n\nobj = C()\nobj.display()",
        options: [
            "Parent",
            "Child",
            "Grandparent",
            "Error"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass A:\n def __init__(self):\n  print('A')\n\nclass B(A):\n def __init__(self):\n  print('B')\n  super().__init__()\n\nclass C(B):\n def __init__(self):\n  print('C')\n  super().__init__()\n\nC()",
        options: [
            "A B C",
            "C B A",
            "B C A",
            "C A B"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass A:\n def value(self):\n  return 10\n\nclass B(A):\n def value(self):\n  return super().value() + 5\n\nclass C(B):\n def value(self):\n  return super().value() + 10\n\nobj = C()\nprint(obj.value())",
        options: [
            "10",
            "15",
            "20",
            "25"
        ],
        answer: 2
    }

];
