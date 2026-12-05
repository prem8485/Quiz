const questions = [

    // ==========================================
    // PYTHON INHERITANCE (Q1–Q25)
    // Single, Multiple and Multilevel Inheritance
    // ==========================================

    // ==========================================
    // EASY LEVEL (Q1–Q8)
    // Single Inheritance
    // ==========================================

       // ==========================================
    // PYTHON FUNDAMENTALS AND OOP (Q26–Q50)
    // ==========================================

    // ==========================================
    // EASY LEVEL (Q26–Q33)
    // Lists, Tuples, Functions, Strings and Loops
    // ==========================================

    {
        question: "Which of the following is a major difference between List and Tuple in Python?",
        options: [
            "List is immutable and Tuple is mutable",
            "List is mutable and Tuple is immutable",
            "Both are immutable",
            "Both are mutable"
        ],
        answer: 1
    },
    {
        question: "Which symbol is used to create a tuple in Python?",
        options: [
            "[]",
            "{}",
            "()",
            "<>"
        ],
        answer: 2
    },
    {
        question: "What is the purpose of the return statement in a function?",
        options: [
            "To repeat a function",
            "To terminate a loop",
            "To send a value back from a function",
            "To define a variable"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nx = 'PYTHON'\nprint(x[1:4])",
        options: [
            "PYT",
            "YTH",
            "YTHO",
            "THO"
        ],
        answer: 1
    },
    {
        question: "Which statement is used to skip the current iteration of a loop?",
        options: [
            "break",
            "pass",
            "continue",
            "return"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nfor i in range(2, 7, 2):\n    print(i, end=' ')",
        options: [
            "2 3 4 5 6",
            "2 4 6",
            "2 4 6 8",
            "3 5 7"
        ],
        answer: 1
    },
    {
        question: "Which statement is used as a placeholder when no action is required?",
        options: [
            "break",
            "continue",
            "return",
            "pass"
        ],
        answer: 3
    },
    {
        question: "What will be the output?\n\nnumbers = [10, 20, 30]\nnumbers[1] = 50\nprint(numbers)",
        options: [
            "[10, 20, 30]",
            "[10, 50, 30]",
            "(10, 50, 30)",
            "Error"
        ],
        answer: 1
    },

    // ==========================================
    // MEDIUM LEVEL (Q34–Q42)
    // OOP, Constructors, Overriding, Overloading,
    // Lambda and Multiple Inheritance
    // ==========================================

    {
        question: "Which of the following is NOT a fundamental feature of OOP?",
        options: [
            "Inheritance",
            "Encapsulation",
            "Polymorphism",
            "Compilation"
        ],
        answer: 3
    },
    {
        question: "What is the purpose of the __init__() method in Python?",
        options: [
            "To destroy an object",
            "To initialize object attributes",
            "To inherit another class",
            "To define a loop"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nclass Student:\n    def __init__(self, name):\n        self.name = name\n\ns = Student('Rahul')\nprint(s.name)",
        options: [
            "Student",
            "self",
            "Rahul",
            "Error"
        ],
        answer: 2
    },
    {
        question: "What is method overriding in Python?",
        options: [
            "Defining multiple classes",
            "Redefining a parent class method in a child class",
            "Deleting a method",
            "Calling two methods simultaneously"
        ],
        answer: 1
    },
    {
        question: "Which concept allows the same operator to behave differently for different objects?",
        options: [
            "Inheritance",
            "Encapsulation",
            "Operator Overloading",
            "Abstraction"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nclass A:\n    def show(self):\n        print('A')\n\nclass B(A):\n    def show(self):\n        print('B')\n\nobj = B()\nobj.show()",
        options: [
            "A",
            "B",
            "A B",
            "Error"
        ],
        answer: 1
    },
    {
        question: "Which keyword is used to define an anonymous function in Python?",
        options: [
            "def",
            "anonymous",
            "lambda",
            "function"
        ],
        answer: 2
    },
    {
        question: "What will be the output?\n\nsquare = lambda x: x ** 2\nprint(square(5))",
        options: [
            "10",
            "15",
            "20",
            "25"
        ],
        answer: 3
    },
    {
        question: "What is the output of the following code?\n\nclass A:\n    def show(self):\n        print('A')\n\nclass B:\n    def show(self):\n        print('B')\n\nclass C(A, B):\n    pass\n\nC().show()",
        options: [
            "A",
            "B",
            "A B",
            "Error"
        ],
        answer: 0
    },

    // ==========================================
    // ADVANCED LEVEL (Q43–Q50)
    // MRO, Operator Overloading, NumPy,
    // Data Visualization and Lambda
    // ==========================================

    {
        question: "Which method is used to display the Method Resolution Order (MRO) of a class?",
        options: [
            "class.order()",
            "mro()",
            "order()",
            "resolution()"
        ],
        answer: 1
    },
    {
        question: "Which special method is called when the + operator is used with user-defined objects?",
        options: [
            "__add__()",
            "__sum__()",
            "__plus__()",
            "__operator__()"
        ],
        answer: 0
    },
    {
        question: "What will be the output?\n\nclass Number:\n    def __init__(self, x):\n        self.x = x\n\n    def __add__(self, other):\n        return self.x + other.x\n\na = Number(10)\nb = Number(20)\nprint(a + b)",
        options: [
            "10",
            "20",
            "30",
            "Error"
        ],
        answer: 2
    },
    {
        question: "Which Python library is mainly used for numerical computations and multidimensional arrays?",
        options: [
            "Matplotlib",
            "NumPy",
            "Seaborn",
            "Tkinter"
        ],
        answer: 1
    },
    {
        question: "Which function is used to create a NumPy array?",
        options: [
            "numpy.list()",
            "numpy.array()",
            "numpy.create()",
            "numpy.matrix_list()"
        ],
        answer: 1
    },
    {
        question: "Which Python library is commonly used for data visualization?",
        options: [
            "NumPy",
            "OS",
            "Matplotlib",
            "Random"
        ],
        answer: 2
    },
    {
        question: "Which type of chart is most suitable for displaying trends over time?",
        options: [
            "Pie Chart",
            "Line Chart",
            "Histogram",
            "Scatter Plot"
        ],
        answer: 1
    },
    {
        question: "What will be the output?\n\nfrom functools import reduce\n\nnumbers = [1, 2, 3, 4]\nresult = reduce(lambda x, y: x + y, numbers)\nprint(result)",
        options: [
            "4",
            "6",
            "10",
            "24"
        ],
        answer: 2
    }
];
