const skillTrees = [
  {
    "id": "software",
    "title": "Software",
    "subtitle": "Programming & development",
    "icon": "\ud83d\udcbb",
    "lessons": [
      {
        "id": "software-dev-basics",
        "title": "Programming & Development Basics",
        "icon": "\ud83d\udcbe",
        "intro": [
          "This lesson covers the basics of computer software, the instructions and programs behind programming and development. By the end, you will understand what files and folders actually are, what an operating system does, how apps differ from the OS, the difference between code and a running program, and how software and hardware relate to each other.",
          "A file is a container of data, like a document, photo, or song. A folder does not hold data itself. It simply organizes files, and other folders, so they are easier to find. If you picture your computer's storage as a filing cabinet, files are the actual papers inside, and folders are the labeled dividers that keep them organized.",
          "An operating system, or OS, is the core software that manages a computer's hardware and runs every other program. Windows, macOS, and Linux are all examples. Every app you open, whether it is a browser, a game, or a word processor, relies on the OS to manage memory, storage, and access to the hardware, so the app itself does not have to handle any of that.",
          "The operating system runs the computer itself. Apps are separate programs that run on top of the OS to do specific jobs, like writing a document or editing a photo. Because apps depend on the OS to function, if the OS crashes, the apps running on top of it usually stop working too, since they were relying on it the whole time.",
          "Code is a set of instructions written in a programming language that a computer can follow precisely. Once code is compiled or run, you get a working program. In short, code is what a person writes, and a program is what actually runs once that code has been processed by the computer.",
          "Hardware is the physical equipment, like the CPU and the storage drive. Software is the set of instructions, like an app or an operating system, that tells the hardware what to do. Even excellent hardware cannot function properly without correct software telling it what to do, which is why both pieces matter.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "files-folders",
            "easy": {
              "question": "What is a file?",
              "choices": [
                "A physical circuit board in the computer",
                "A container of data like a document",
                "A specific type of internet connection",
                "A popular brand name of computer"
              ],
              "correct": 1,
              "explanation": "A file is just stored data, whether that is text, an image, or a song, given a name and a location."
            },
            "hard": {
              "question": "What is the actual difference between a file and a folder?",
              "choices": [
                "A folder can only ever hold one file",
                "They are simply two names for the same thing",
                "A file can hold other files, but a folder cannot",
                "A folder organizes files, while a file holds data"
              ],
              "correct": 3,
              "explanation": "Folders are purely organizational containers. Files are where the actual content lives."
            },
            "bonus": {
              "question": "Which of these is a folder rather than a file?",
              "choices": [
                "photo.jpg",
                "Downloads",
                "notes.txt",
                "song.mp3"
              ],
              "correct": 1,
              "explanation": "\"Downloads\" is a folder that holds files. The other three are files with content in them."
            }
          },
          {
            "id": "operating-system",
            "easy": {
              "question": "What is an operating system?",
              "choices": [
                "A single app you can install",
                "A specific brand of monitor",
                "The core software that manages the hardware",
                "A harmful type of computer virus"
              ],
              "correct": 2,
              "explanation": "Windows, macOS, and Linux are all operating systems, the software everything else runs on top of."
            },
            "hard": {
              "question": "Why can you not simply run apps directly on hardware without an OS?",
              "choices": [
                "There is no real reason, it is just a convention",
                "Apps rely on the OS to manage memory and storage",
                "Hardware physically refuses to turn on without an OS installed",
                "Apps do not actually need any hardware at all"
              ],
              "correct": 1,
              "explanation": "The OS handles the shared, complicated work of memory, files, and devices, so apps do not have to."
            },
            "bonus": {
              "question": "Which of these is an operating system?",
              "choices": [
                "Spotify",
                "Microsoft Word",
                "macOS",
                "Google Chrome"
              ],
              "correct": 2,
              "explanation": "The other three are applications that run on top of an operating system like macOS."
            }
          },
          {
            "id": "apps-vs-os",
            "easy": {
              "question": "What is the difference between an app and the operating system?",
              "choices": [
                "Apps run the computer, and the OS is optional",
                "The OS is only used for playing games",
                "Apps and the OS are the exact same thing",
                "The OS runs the computer while apps run on top"
              ],
              "correct": 3,
              "explanation": "The OS is the foundation. Apps are what you actually install and open to do specific things."
            },
            "hard": {
              "question": "If the operating system crashes, what typically happens to open apps?",
              "choices": [
                "They become a brand new operating system",
                "They keep running as if nothing happened",
                "They stop working too, since they depend on it",
                "They automatically move to a different computer"
              ],
              "correct": 2,
              "explanation": "Apps depend on the OS for memory, screen access, and more. If it goes down, they go down with it."
            },
            "bonus": {
              "question": "Which pairing is correct?",
              "choices": [
                "OS: Word, App: Excel",
                "OS: Photoshop, App: Windows",
                "OS: Spotify, App: macOS",
                "OS: Windows, App: Photoshop"
              ],
              "correct": 3,
              "explanation": "Windows is an operating system. Photoshop is an application that runs on top of it."
            }
          },
          {
            "id": "code-vs-program",
            "easy": {
              "question": "What is 'code'?",
              "choices": [
                "A secret hidden password",
                "A specific type of hardware cable",
                "Instructions written in a programming language",
                "The name of a computer's manufacturer"
              ],
              "correct": 2,
              "explanation": "Code is just written instructions in a language designed for computers to follow precisely."
            },
            "hard": {
              "question": "What is the relationship between code and a running program?",
              "choices": [
                "A program is written first, then code follows",
                "Code only exists after the program stops running",
                "They are always the exact same file",
                "Code is written instructions, and a program is what runs"
              ],
              "correct": 3,
              "explanation": "You write code. The computer turns it into a running program through compiling or interpreting it."
            },
            "bonus": {
              "question": "Which best describes 'source code'?",
              "choices": [
                "A computer's unique serial number",
                "A finished application icon",
                "Human readable instructions before they become a program",
                "A type of file compression method"
              ],
              "correct": 2,
              "explanation": "\"Source\" means the original, human authored version, before any translation into a running program."
            }
          },
          {
            "id": "software-hardware-relationship",
            "easy": {
              "question": "What is the basic relationship between software and hardware?",
              "choices": [
                "Hardware only ever exists inside software",
                "Software is a physical part inside the computer",
                "Hardware and software are the exact same thing",
                "Software gives instructions, and hardware carries them out"
              ],
              "correct": 3,
              "explanation": "Software is instructions, or code. Hardware is the physical machine that executes them."
            },
            "hard": {
              "question": "If a computer has excellent hardware but broken software, what happens?",
              "choices": [
                "The hardware automatically repairs the software",
                "The computer still will not work properly",
                "The computer runs much faster than normal",
                "Nothing changes, since they never affect each other"
              ],
              "correct": 1,
              "explanation": "Even the best hardware is useless without correct instructions telling it what to do."
            },
            "bonus": {
              "question": "Which pairing correctly matches software with the hardware that runs it?",
              "choices": [
                "Software: the motherboard, Hardware: an OS",
                "Software: RAM, Hardware: a spreadsheet app",
                "Software: a photo app, Hardware: the CPU",
                "Software: the CPU, Hardware: a photo app"
              ],
              "correct": 2,
              "explanation": "The app is the software, or instructions. The CPU is the physical hardware that carries them out."
            }
          }
        ]
      },
      {
        "id": "software-variables-data",
        "title": "Variables & Data Basics",
        "icon": "\ud83d\udd22",
        "intro": [
          "This lesson covers the basic building blocks used in almost every programming language. By the end, you will understand what a variable is, what a data type is, how a constant differs from a variable, what an array is, and what a boolean value represents.",
          "A variable is a named container that stores a value, similar to a labeled box you can look inside and update. Programmers give variables descriptive names, like totalPrice instead of x, so the code stays easy for people to read and understand later.",
          "A data type is a category that tells the computer what kind of value something is, such as a number, a piece of text, or a true or false value. This matters because different types behave differently. A number can be added or compared mathematically, while text cannot, even if it looks like a number.",
          "A constant is a value that is set once and never changes, unlike a variable, which can be updated later in the program. Programmers use constants for values that should always stay the same, like the number of days in a week, to help prevent accidental changes.",
          "An array, also called a list, is an ordered collection of values stored together. Instead of creating a separate variable for every related value, a programmer can group them into one array and work with the whole collection at once.",
          "A boolean value is either true or false, representing a simple yes or no state. Booleans are what let a program make decisions, such as running one block of code when a condition is true and a different block when it is false.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "variables",
            "easy": {
              "question": "What is a variable in programming?",
              "choices": [
                "A named container that stores a value",
                "A type of computer virus",
                "A physical memory chip",
                "A file extension"
              ],
              "correct": 0,
              "explanation": "A variable is a name you give to a stored value, so your code can refer to it and change it later."
            },
            "hard": {
              "question": "Why do programmers give variables descriptive names, like totalPrice instead of x?",
              "choices": [
                "It makes the code easier for people to read",
                "It makes the program run much faster",
                "The computer requires descriptive names to work",
                "Short names are not allowed in any language"
              ],
              "correct": 0,
              "explanation": "The computer does not care about the name, but a clear name helps you and others understand what the code is doing."
            },
            "bonus": {
              "question": "Which of these is a good example of a variable?",
              "choices": [
                "age = 25",
                "print",
                "if",
                "function"
              ],
              "correct": 0,
              "explanation": "age = 25 stores a value under a name. The others are keywords or commands, not stored values."
            }
          },
          {
            "id": "data-types",
            "easy": {
              "question": "What is a 'data type' in programming?",
              "choices": [
                "A category describing what kind of value it is",
                "A specific brand of computer hardware",
                "A particular type of file folder",
                "A general purpose programming language"
              ],
              "correct": 0,
              "explanation": "Data types like numbers, text, and true or false values tell the computer how to treat and store that data."
            },
            "hard": {
              "question": "Why does it matter whether a value is stored as a number or as text?",
              "choices": [
                "It changes how the value can be used",
                "It has no real effect on anything",
                "Text values always run faster than numbers",
                "Only numbers can be stored in a computer"
              ],
              "correct": 0,
              "explanation": "A number can be added or compared mathematically, while text cannot, even if it looks like a number, such as \"5\"."
            },
            "bonus": {
              "question": "Which of these is an example of text data, not a number?",
              "choices": [
                "\"hello\"",
                "42",
                "3.14",
                "1000"
              ],
              "correct": 0,
              "explanation": "\"hello\" is text, often called a string, while the others are numeric values."
            }
          },
          {
            "id": "constants",
            "easy": {
              "question": "What is the difference between a variable and a constant?",
              "choices": [
                "A constant's value cannot be changed after it is set",
                "A constant can only hold numbers",
                "A variable can only be used once",
                "There is no real difference between them"
              ],
              "correct": 0,
              "explanation": "A constant is set once and stays fixed, while a variable's value can be updated later in the program."
            },
            "hard": {
              "question": "Why might a programmer use a constant instead of a variable for a value like the number of days in a week?",
              "choices": [
                "It prevents the value from being changed later",
                "Constants always use less computer memory",
                "Variables cannot ever store numbers",
                "Constants make the program run faster"
              ],
              "correct": 0,
              "explanation": "Using a constant signals that the value should never change, which helps prevent accidental bugs."
            },
            "bonus": {
              "question": "Which value would make the most sense as a constant?",
              "choices": [
                "The value of pi",
                "A user's current score in a game",
                "The current time",
                "A shopping cart total"
              ],
              "correct": 0,
              "explanation": "Pi never changes, which makes it a natural constant, unlike a score or total that updates as the program runs."
            }
          },
          {
            "id": "arrays",
            "easy": {
              "question": "What is an array or list in programming?",
              "choices": [
                "An ordered collection of values stored together",
                "A single number",
                "A type of computer error",
                "A programming language"
              ],
              "correct": 0,
              "explanation": "An array groups multiple values together in order, so you can work with them as a single collection."
            },
            "hard": {
              "question": "Why would a programmer use an array instead of many separate variables?",
              "choices": [
                "It is easier to manage related values together",
                "Arrays are required to store any value at all",
                "Separate variables always run much faster",
                "Arrays can only hold one value at a time"
              ],
              "correct": 0,
              "explanation": "An array lets you loop through and manage many related values at once, instead of naming each one separately."
            },
            "bonus": {
              "question": "Which of these best represents an array of numbers?",
              "choices": [
                "[1, 2, 3, 4]",
                "1",
                "\"hello\"",
                "true"
              ],
              "correct": 0,
              "explanation": "The bracketed list holds multiple values together, which is exactly what an array is."
            }
          },
          {
            "id": "booleans",
            "easy": {
              "question": "What is a boolean value?",
              "choices": [
                "A value that is either true or false",
                "A number with decimal points",
                "A type of computer chip",
                "A block of text"
              ],
              "correct": 0,
              "explanation": "Boolean values represent a simple yes or no, on or off, true or false state."
            },
            "hard": {
              "question": "Why are boolean values useful in programming?",
              "choices": [
                "They let a program make decisions based on conditions",
                "They store large amounts of text",
                "They make programs run without any code",
                "They are only used for storing colors"
              ],
              "correct": 0,
              "explanation": "Booleans power decisions, like whether to run a certain block of code, based on whether a condition is true or false."
            },
            "bonus": {
              "question": "Which of these is a boolean value?",
              "choices": [
                "true",
                "42",
                "\"yes\"",
                "3.14"
              ],
              "correct": 0,
              "explanation": "true (and false) are the actual boolean values. The word \"yes\" is text, not a boolean."
            }
          }
        ]
      },
      {
        "id": "software-control-flow",
        "title": "Control Flow & Functions",
        "icon": "\ud83d\udd01",
        "intro": [
          "This lesson covers how programs make decisions and repeat work, the basic control flow that shows up in almost every piece of software. By the end, you will understand what an if statement does, what a loop is for, what a function is, how comparison operators work, and what debugging means.",
          "An if statement runs a block of code only when a condition is true, and an accompanying else branch runs different code when that condition is false. This is how programs make decisions, like showing a discount only when a cart total is over a certain amount.",
          "A loop is a block of code that repeats until a condition is met, saving a programmer from writing the same instructions over and over by hand. Printing every item in a list of 100 names is exactly the kind of repetitive task loops are built for.",
          "A function is a reusable block of code that performs a specific task. Breaking a program into functions instead of one long block makes the code easier to reuse, test, and understand, since each function stays focused on one job.",
          "Comparison operators, like > or ==, compare two values and produce a true or false result. It is worth knowing the difference between a single = which assigns a value, and a double == which checks whether two values are equal.",
          "Debugging is the process of finding and fixing errors in code. Reading the exact error message is usually the first step, since it often points directly to what went wrong and where in the code to look.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "conditionals",
            "easy": {
              "question": "What does an 'if statement' do in programming?",
              "choices": [
                "It runs code only when a condition is true",
                "It deletes a file from the computer",
                "It always runs every line of code",
                "It connects the program to the internet"
              ],
              "correct": 0,
              "explanation": "An if statement checks a condition and only runs its code when that condition is true."
            },
            "hard": {
              "question": "Why would a program use an 'else' along with an 'if'?",
              "choices": [
                "To run different code when the condition is false instead",
                "To repeat the same code forever",
                "To store a value in a variable",
                "To make the program stop completely"
              ],
              "correct": 0,
              "explanation": "The else branch gives the program something to do when the if condition does not hold, covering the other case."
            },
            "bonus": {
              "question": "Which situation is a good use for an if statement?",
              "choices": [
                "Applying a discount when the cart total is high",
                "Printing a single number",
                "Storing a user's name",
                "Adding two numbers together"
              ],
              "correct": 0,
              "explanation": "An if statement is exactly for conditional behavior, like applying a discount only when a condition is met."
            }
          },
          {
            "id": "loops",
            "easy": {
              "question": "What is a loop in programming?",
              "choices": [
                "Code that repeats until a condition is met",
                "A harmful type of computer virus",
                "A physical part of the computer",
                "A file that cannot be opened"
              ],
              "correct": 0,
              "explanation": "A loop repeats a set of instructions, saving you from writing the same code over and over by hand."
            },
            "hard": {
              "question": "Why would a programmer use a loop instead of writing the same line of code 100 times?",
              "choices": [
                "A loop repeats the code automatically and is easier to maintain",
                "Loops are required before any code can run",
                "Repeated code always runs faster than a loop",
                "Loops can only run a single time"
              ],
              "correct": 0,
              "explanation": "A loop handles repetition automatically, which is shorter to write and easier to change later if needed."
            },
            "bonus": {
              "question": "Which task is a good fit for a loop?",
              "choices": [
                "Printing every item in a list of 100 names",
                "Storing just a single number value",
                "Checking if a password is correct",
                "Defining exactly what a variable is"
              ],
              "correct": 0,
              "explanation": "Printing every item in a list is repetitive work, exactly the kind of task loops are built for."
            }
          },
          {
            "id": "functions",
            "easy": {
              "question": "What is a function in programming?",
              "choices": [
                "A reusable block of code for one task",
                "A specific type of computer hardware",
                "A file stored on a hard drive",
                "A common type of error message"
              ],
              "correct": 0,
              "explanation": "A function packages up a set of steps so it can be reused by calling its name, instead of rewriting the steps each time."
            },
            "hard": {
              "question": "Why do programmers break code into functions instead of writing one long block?",
              "choices": [
                "It makes the code easier to reuse, test, and understand",
                "Functions make a program run on more computers",
                "Long code blocks are not allowed in any language",
                "Functions always delete unused variables automatically"
              ],
              "correct": 0,
              "explanation": "Breaking code into functions keeps each piece focused, which makes it easier to reuse, test, and read later."
            },
            "bonus": {
              "question": "Which of these best describes calling a function?",
              "choices": [
                "Running that block of code by its name",
                "Deleting the function completely",
                "Creating a brand new programming language",
                "Turning off the entire computer"
              ],
              "correct": 0,
              "explanation": "Calling a function means telling the program to run that reusable block of code right now."
            }
          },
          {
            "id": "comparison-operators",
            "easy": {
              "question": "What does a comparison operator, like > or ==, do in code?",
              "choices": [
                "It compares two values and returns true or false",
                "It stores a brand new variable",
                "It deletes a line of code",
                "It connects the computer to a printer"
              ],
              "correct": 0,
              "explanation": "Comparison operators check a relationship between two values, like whether they are equal, and produce a true or false result."
            },
            "hard": {
              "question": "What is the difference between = and == in most programming languages?",
              "choices": [
                "= assigns a value, and == checks equality",
                "They always mean the exact same thing",
                "== assigns a value, and = compares values",
                "Neither symbol is ever used in programming"
              ],
              "correct": 0,
              "explanation": "A single = stores a value into a variable, while a double == asks a true or false question about equality."
            },
            "bonus": {
              "question": "Which expression checks whether two values are equal?",
              "choices": [
                "score == 100",
                "score = 100",
                "score + 100",
                "score"
              ],
              "correct": 0,
              "explanation": "The double equals sign is the comparison that checks equality, rather than assigning a value."
            }
          },
          {
            "id": "debugging",
            "easy": {
              "question": "What is 'debugging' in programming?",
              "choices": [
                "Finding and fixing errors in code",
                "Deleting an entire program",
                "Writing code for the very first time",
                "Connecting to the internet"
              ],
              "correct": 0,
              "explanation": "Debugging is the process of tracking down why code is not behaving as expected and correcting it."
            },
            "hard": {
              "question": "Why is reading the exact error message usually the first step in debugging?",
              "choices": [
                "It often points to what went wrong",
                "Error messages are always irrelevant to the problem",
                "It permanently deletes the bug from the code",
                "It rewrites the entire program automatically"
              ],
              "correct": 0,
              "explanation": "Error messages often include the type of problem and the exact location, which narrows down where to look."
            },
            "bonus": {
              "question": "Which action is a normal part of debugging?",
              "choices": [
                "Reading the error message and checking the code",
                "Immediately deleting the entire project file",
                "Ignoring the problem entirely",
                "Restarting the computer without reading anything"
              ],
              "correct": 0,
              "explanation": "Reading the error and inspecting the code it points to is the standard first step in fixing a bug."
            }
          }
        ]
      },
      {
        "id": "software-web-internet",
        "title": "Web & Internet Basics",
        "icon": "\ud83c\udf10",
        "intro": [
          "This lesson covers the basics of how the web and internet actually work behind the scenes. By the end, you will understand what happens when you visit a website, what a client and a server are, what HTTP means, what an API does, and the difference between frontend and backend development.",
          "When you type a website address into your browser, your browser sends a request for that page to a server somewhere else, which sends the page back for your browser to display. This request and response happens in a fraction of a second, every time you load a page.",
          "A server is a computer that stores and sends out data when requested, while a client, like your browser, is what sends the request and displays the response. Your laptop is almost always acting as the client when you are browsing the web.",
          "HTTP, short for hypertext transfer protocol, is the set of rules browsers and servers use to exchange web page data. When you see https with a padlock icon, the 's' means that connection is encrypted, so the data traveling between you and the site is protected.",
          "An API, or application programming interface, is a defined way for one piece of software to request data or actions from another. A weather app, for example, can use an API to request current, live conditions from a service that tracks the weather, instead of storing that data itself.",
          "Frontend development is what users actually see and interact with, like the layout and buttons on a page. Backend development handles the logic and data behind the scenes, like checking whether a submitted password is correct.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "how-the-web-works",
            "easy": {
              "question": "What happens when you type a website address into your browser?",
              "choices": [
                "Your browser requests that page from a server and displays it",
                "The website is instantly copied to your hard drive forever",
                "Your computer becomes a server for that site",
                "Nothing happens until you restart your computer"
              ],
              "correct": 0,
              "explanation": "Your browser sends a request over the internet to a server, which sends back the page for your browser to display."
            },
            "hard": {
              "question": "Why can a website you visit look different on your phone and your laptop?",
              "choices": [
                "The page can adjust its layout for different screens",
                "Every website is a completely different program on each device",
                "Phones cannot actually load any real websites",
                "The internet sends a different website by accident"
              ],
              "correct": 0,
              "explanation": "Responsive web design lets the same page adjust its layout depending on the size of the screen showing it."
            },
            "bonus": {
              "question": "What is the basic role of a web browser?",
              "choices": [
                "Requesting and displaying web pages for you",
                "Physically storing the entire internet",
                "Generating electricity for your computer",
                "Replacing your computer's operating system"
              ],
              "correct": 0,
              "explanation": "A browser's job is to request pages from servers and render them so you can see and interact with them."
            }
          },
          {
            "id": "client-server",
            "easy": {
              "question": "In web terms, what is a 'server'?",
              "choices": [
                "A computer that stores and sends data",
                "A specific type of keyboard shortcut",
                "A specific brand of web browser",
                "A physical cable connecting two computers"
              ],
              "correct": 0,
              "explanation": "A server is a computer that waits for requests and responds with data, like a web page or a file."
            },
            "hard": {
              "question": "What is the basic relationship between a client and a server?",
              "choices": [
                "The client requests information, and the server responds with it",
                "The server requests information, and the client responds with it",
                "They are two names for the exact same computer",
                "Clients and servers never actually communicate"
              ],
              "correct": 0,
              "explanation": "Your browser acts as the client, sending a request, while the server on the other end sends back a response."
            },
            "bonus": {
              "question": "When you load a webpage, which one is your laptop acting as?",
              "choices": [
                "The client",
                "The server",
                "Neither one at all",
                "Both at the exact same time"
              ],
              "correct": 0,
              "explanation": "Your laptop is the client here. It is requesting the page, not hosting and sending it out to others."
            }
          },
          {
            "id": "http",
            "easy": {
              "question": "What does HTTP stand for and roughly do?",
              "choices": [
                "It is the protocol browsers use to load pages",
                "It is a type of computer virus",
                "It is the name of a specific web browser",
                "It is a programming language for building apps"
              ],
              "correct": 0,
              "explanation": "HTTP, hypertext transfer protocol, is the set of rules browsers and servers use to exchange web page data."
            },
            "hard": {
              "question": "Why does the padlock icon and 'https' in your browser matter?",
              "choices": [
                "It means the connection between you and the site is encrypted",
                "It means the website has no server at all",
                "It means the site cannot be visited on mobile devices",
                "It means the page will load instantly with no delay"
              ],
              "correct": 0,
              "explanation": "The 's' in https stands for secure, meaning the data traveling between you and the site is encrypted."
            },
            "bonus": {
              "question": "Which of these is an example of an HTTP request happening?",
              "choices": [
                "Your browser loading an article you clicked",
                "Plugging in a new keyboard",
                "Turning on your computer monitor",
                "Installing a new hard drive"
              ],
              "correct": 0,
              "explanation": "Loading a page you clicked is your browser sending an HTTP request and receiving the page back."
            }
          },
          {
            "id": "apis",
            "easy": {
              "question": "What is an API, in simple terms?",
              "choices": [
                "A way for one program to talk to another",
                "A harmful type of computer virus",
                "A physical connector on a computer",
                "A specific brand of programming language"
              ],
              "correct": 0,
              "explanation": "An API, application programming interface, defines how different pieces of software can request data or actions from each other."
            },
            "hard": {
              "question": "Why might a weather app use an API instead of storing weather data itself?",
              "choices": [
                "It can request live data from a tracking service",
                "APIs make apps completely unable to access the internet",
                "Storing data itself would be required by law",
                "APIs are only used for storing photos"
              ],
              "correct": 0,
              "explanation": "An API lets the app request fresh data from a weather service in real time, instead of relying on stored, outdated data."
            },
            "bonus": {
              "question": "Which of these is a typical example of using an API?",
              "choices": [
                "An app requesting today's exchange rate",
                "Turning on a laptop computer",
                "Deleting a file from a folder",
                "Charging a phone's battery fully"
              ],
              "correct": 0,
              "explanation": "Requesting live data, like an exchange rate, from another service is a classic example of using an API."
            }
          },
          {
            "id": "frontend-backend",
            "easy": {
              "question": "What is the difference between frontend and backend development?",
              "choices": [
                "Frontend is what users see, backend handles logic and data behind the scenes",
                "They are two names for the exact same thing",
                "Backend is what users see, frontend stores the data",
                "Frontend only works on phones, backend only on computers"
              ],
              "correct": 0,
              "explanation": "The frontend is the visible interface, while the backend handles data, logic, and storage that users do not directly see."
            },
            "hard": {
              "question": "When you submit a login form, which part actually checks if your password is correct?",
              "choices": [
                "The backend, which checks the password against stored data",
                "The frontend, using only the colors on the page",
                "Neither part checks anything at all",
                "Your web browser's bookmarks bar"
              ],
              "correct": 0,
              "explanation": "The backend handles the actual verification, comparing your submitted password against securely stored account data."
            },
            "bonus": {
              "question": "Which of these is a frontend concern rather than a backend one?",
              "choices": [
                "How a button looks on the page",
                "Verifying a password against stored account data",
                "Storing user data in a database",
                "Processing a payment fully and securely"
              ],
              "correct": 0,
              "explanation": "Visual layout and appearance are frontend concerns, while data handling and verification happen on the backend."
            }
          }
        ]
      },
      {
        "id": "software-dev-practices",
        "title": "Software Development Practices",
        "icon": "\ud83d\udee0\ufe0f",
        "intro": [
          "This lesson covers common practices that professional developers use to build reliable software. By the end, you will understand why testing matters, what comments are for, what the software development lifecycle describes, what technical debt means, and what a code review checks for.",
          "Testing checks that code behaves the way it is supposed to, catching problems before real users run into them. Developers often write tests before shipping a new feature, since catching a bug during testing is far cheaper than a user discovering it after release.",
          "A comment explains something to human readers, not to the computer, which ignores comments completely when running the program. Experienced developers often say to comment on why a decision was made, since well named code usually already shows what it is doing.",
          "The software development lifecycle describes the stages a piece of software goes through, from planning to building, testing, and release. Testing before a wide release limits how many people are affected if something turns out to be broken.",
          "Technical debt refers to the shortcuts taken now that create extra work to fix properly later. Sometimes a team intentionally takes on technical debt, shipping a working but imperfect feature quickly, with plans to improve it afterward.",
          "A code review is when another developer checks proposed code changes before they merge, looking for bugs, unclear logic, or missed edge cases. A second set of eyes often catches things the original author did not notice.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "testing",
            "easy": {
              "question": "What is the purpose of testing code?",
              "choices": [
                "To check that the code behaves as expected",
                "To make the code run on more computers",
                "To permanently delete all unused code",
                "To translate code into a different language"
              ],
              "correct": 0,
              "explanation": "Testing verifies that code produces the expected results, catching problems before real users run into them."
            },
            "hard": {
              "question": "Why do developers often write tests before shipping a new feature?",
              "choices": [
                "Tests can catch bugs before they reach real users",
                "Tests are required to make the code run at all",
                "Writing tests makes code invisible to other developers",
                "Tests replace the need to write any actual code"
              ],
              "correct": 0,
              "explanation": "Catching a bug in testing is far cheaper and less disruptive than a real user discovering it after release."
            },
            "bonus": {
              "question": "Which of these is an example of testing a piece of code?",
              "choices": [
                "Checking that a function returns the right value",
                "Changing the color of a button",
                "Renaming a single variable",
                "Deleting an old file"
              ],
              "correct": 0,
              "explanation": "Verifying that a function produces the expected result, like 4 for 2 plus 2, is exactly what a test checks."
            }
          },
          {
            "id": "comments-readability",
            "easy": {
              "question": "What is the purpose of a comment in code?",
              "choices": [
                "To explain something to human readers",
                "To make the program run faster",
                "To fix bugs on its own",
                "To delete all unused variables"
              ],
              "correct": 0,
              "explanation": "Comments are notes for people reading the code. The computer ignores them completely when running the program."
            },
            "hard": {
              "question": "Why do experienced developers say to write comments that explain why, not what?",
              "choices": [
                "Well named code already shows what it does",
                "Comments are illegal in most programming languages",
                "The what is always more important than the why",
                "Comments always slow down the program significantly"
              ],
              "correct": 0,
              "explanation": "Clear code and variable names usually show what is happening, so a comment is most valuable explaining a non-obvious reason."
            },
            "bonus": {
              "question": "Which is a well written, useful comment?",
              "choices": [
                "// Caching this because the call is slow",
                "// This is code",
                "// Just a comment",
                "// Do not read this"
              ],
              "correct": 0,
              "explanation": "The first comment explains the reasoning behind a decision, which is exactly what a helpful comment should do."
            }
          },
          {
            "id": "sdlc",
            "easy": {
              "question": "What does the software development lifecycle broadly describe?",
              "choices": [
                "The stages software goes through before release",
                "A single line of written code",
                "A harmful type of computer virus",
                "The physical parts inside a computer"
              ],
              "correct": 0,
              "explanation": "The software development lifecycle describes stages like planning, building, testing, and releasing software."
            },
            "hard": {
              "question": "Why do most software teams test a feature before releasing it to everyone?",
              "choices": [
                "To catch problems while the impact is still small",
                "Testing is only done after a product has already failed",
                "Releasing without testing is always faster and safer",
                "Testing has no effect on the quality of the release"
              ],
              "correct": 0,
              "explanation": "Testing early, before a wide release, limits how many people are affected if something is actually broken."
            },
            "bonus": {
              "question": "Which of these is a normal stage in the software development lifecycle?",
              "choices": [
                "Testing the software before it is released",
                "Formatting the computer's hard drive",
                "Buying a new monitor",
                "Charging a laptop battery"
              ],
              "correct": 0,
              "explanation": "Testing before release is a standard stage, unlike the other unrelated hardware related options."
            }
          },
          {
            "id": "technical-debt",
            "easy": {
              "question": "What does 'technical debt' generally refer to in software?",
              "choices": [
                "Shortcuts taken now that create extra work to fix later",
                "Money a company owes to a bank",
                "A type of computer hardware failure",
                "A feature that has been fully completed"
              ],
              "correct": 0,
              "explanation": "Technical debt is the cost of choosing a quick, imperfect solution now instead of a more thorough one."
            },
            "hard": {
              "question": "Why might a team intentionally take on some technical debt?",
              "choices": [
                "To ship a feature faster now, planning to improve it later",
                "Technical debt always makes software completely stop working",
                "It is required by law for all software projects",
                "It permanently deletes the ability to fix bugs"
              ],
              "correct": 0,
              "explanation": "Sometimes shipping something imperfect but working now, then improving it later, is a reasonable tradeoff."
            },
            "bonus": {
              "question": "Which situation is an example of technical debt?",
              "choices": [
                "Hardcoding a value quickly to meet a deadline",
                "Writing a fully tested, well documented feature",
                "Formatting an entire hard drive",
                "Buying brand new office chairs"
              ],
              "correct": 0,
              "explanation": "Taking the quick, hardcoded route to meet a deadline, while planning to fix it properly later, is classic technical debt."
            }
          },
          {
            "id": "code-review",
            "easy": {
              "question": "What is a code review?",
              "choices": [
                "Another developer checking proposed code changes before they merge",
                "A type of computer hardware test",
                "A tool that deletes old code automatically",
                "A meeting with no connection to actual code"
              ],
              "correct": 0,
              "explanation": "A code review is when another developer looks over proposed changes to check for bugs, clarity, and quality."
            },
            "hard": {
              "question": "Why is having someone else review your code often valuable, even if you are confident it works?",
              "choices": [
                "A second person can catch mistakes or edge cases you missed",
                "Other developers are always wrong about your own code",
                "It guarantees the code will run twice as fast",
                "It is only useful for beginners, never experienced developers"
              ],
              "correct": 0,
              "explanation": "A fresh set of eyes often catches edge cases, unclear logic, or bugs the original author did not notice."
            },
            "bonus": {
              "question": "Which comment is typical feedback in a code review?",
              "choices": [
                "This works, but handle the empty list case",
                "I like your new shirt",
                "The weather is nice today",
                "Turn off your laptop computer"
              ],
              "correct": 0,
              "explanation": "Pointing out an unhandled edge case, like an empty list, is exactly the kind of feedback a code review provides."
            }
          }
        ]
      },
      {
        "id": "software-data-structures",
        "title": "Data Structures Basics",
        "icon": "\ud83d\uddc2\ufe0f",
        "intro": [
          "This lesson covers common data structures, the different ways programs organize and store collections of information. By the end, you will understand what a stack is, what a queue is, what a dictionary is, what a linked list is, and what a tree is.",
          "A stack is a collection where the last item added is the first one removed, following last in, first out order. Picture a stack of plates. You can only take the top one off, which is always the one placed most recently.",
          "A queue is a collection where the first item added is the first one removed, following first in, first out order. This matches a line of people waiting for coffee, where whoever arrived first gets served first.",
          "A dictionary, sometimes called a hash map, stores values under unique keys, letting you look something up directly instead of searching through everything. A setting like a username can be stored under a key like username, and retrieved instantly by asking for that key.",
          "A linked list is a chain of items where each one holds a pointer to the next. Inserting something in the middle only requires updating a couple of pointers, rather than shifting every later item over, the way you would with a plain array.",
          "A tree is a structure that starts at a root item and branches out into child items, similar to a folder on your computer that contains subfolders, which can contain more subfolders. This branching shape shows up constantly in programming, from file systems to organizational charts.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "stacks",
            "easy": {
              "question": "What is a stack, as a data structure?",
              "choices": [
                "The last item added is the first one removed",
                "A collection sorted always in alphabetical order",
                "A single fixed value that never changes",
                "A specific type of computer monitor"
              ],
              "correct": 0,
              "explanation": "A stack follows last in, first out order, so whatever was added most recently comes off first."
            },
            "hard": {
              "question": "Which real world object behaves like a stack?",
              "choices": [
                "A stack of plates, where you take the top one off first",
                "A line of people waiting at a ticket counter",
                "A shuffled deck dealt to several players at once",
                "A phone book sorted by last name"
              ],
              "correct": 0,
              "explanation": "Like a stack of plates, you can only add or remove from the top, which is exactly last in, first out behavior."
            },
            "bonus": {
              "question": "If you push 1, 2, then 3 onto a stack, which value comes off first?",
              "choices": [
                "3",
                "1",
                "2",
                "All three at the same time"
              ],
              "correct": 0,
              "explanation": "The most recently pushed value, 3, is removed first, since a stack is last in, first out."
            }
          },
          {
            "id": "queues",
            "easy": {
              "question": "What is a queue, as a data structure?",
              "choices": [
                "The first item added is removed first",
                "The last item added is removed first",
                "A single value stored with no order",
                "A specific type of computer chip"
              ],
              "correct": 0,
              "explanation": "A queue follows first in, first out order, just like people waiting in a line."
            },
            "hard": {
              "question": "Why might a printer use a queue to manage print jobs?",
              "choices": [
                "To print documents in the order they were submitted",
                "To always print the newest document first",
                "To randomly choose which document prints next",
                "To delete documents instead of printing them"
              ],
              "correct": 0,
              "explanation": "A queue processes items in the order they arrived, which matches how people expect their print jobs handled."
            },
            "bonus": {
              "question": "Which everyday situation behaves like a queue?",
              "choices": [
                "People waiting in line at a coffee shop",
                "A stack of plates on a shelf",
                "A single locked box",
                "A shuffled deck of cards"
              ],
              "correct": 0,
              "explanation": "A line at a coffee shop serves the first person who arrived first, matching first in, first out order."
            }
          },
          {
            "id": "dictionaries",
            "easy": {
              "question": "What is a dictionary, or hash map, in programming?",
              "choices": [
                "A collection that stores values under unique keys",
                "A list of numbers sorted from smallest to largest",
                "A single boolean value",
                "A type of computer monitor"
              ],
              "correct": 0,
              "explanation": "A dictionary stores data as key and value pairs, letting you look up a value quickly using its key."
            },
            "hard": {
              "question": "Why might a program use a dictionary to store a user's settings, instead of a plain list?",
              "choices": [
                "It can look up a setting directly by its key",
                "Dictionaries can only store a single value total",
                "Lists are always faster than dictionaries for lookups",
                "Dictionaries cannot store text values at all"
              ],
              "correct": 0,
              "explanation": "Looking up by key is direct, while a plain list would need to be searched item by item to find something."
            },
            "bonus": {
              "question": "Which of these best represents a dictionary entry?",
              "choices": [
                "\"username\": \"alex92\"",
                "[1, 2, 3]",
                "42",
                "true"
              ],
              "correct": 0,
              "explanation": "A key and value pair, like username mapped to alex92, is exactly what a dictionary entry looks like."
            }
          },
          {
            "id": "linked-lists",
            "easy": {
              "question": "What is a linked list?",
              "choices": [
                "A chain where each item points to the next",
                "A single number stored in memory",
                "A common type of computer virus",
                "A grid of rows and columns"
              ],
              "correct": 0,
              "explanation": "A linked list connects items in a chain, where each item holds a reference pointing to the next one."
            },
            "hard": {
              "question": "Why might inserting an item in the middle of a linked list be easier than in a plain array?",
              "choices": [
                "You only update a couple of pointers, not shift items",
                "Linked lists cannot hold more than one item",
                "Arrays are not allowed to store numbers",
                "Linked lists always store items in reverse order"
              ],
              "correct": 0,
              "explanation": "Inserting into an array often means shifting every later item over, while a linked list just relinks a couple of pointers."
            },
            "bonus": {
              "question": "Which best describes how items are connected in a linked list?",
              "choices": [
                "Each item points directly to the next item",
                "Every item is stored at a random unlinked location",
                "Items are only connected by their alphabetical order",
                "Items simply cannot be connected at all ever"
              ],
              "correct": 0,
              "explanation": "The defining feature of a linked list is that each item holds a pointer connecting it to the next one."
            }
          },
          {
            "id": "trees",
            "easy": {
              "question": "What is a tree, as a data structure?",
              "choices": [
                "A structure with a root item branching into child items",
                "A single flat list with no structure",
                "A type of computer monitor",
                "A fixed value that cannot change"
              ],
              "correct": 0,
              "explanation": "A tree starts at a root item and branches out into child items, similar to a family tree or folder structure."
            },
            "hard": {
              "question": "Why is a folder structure on your computer a good real world example of a tree?",
              "choices": [
                "Folders can contain subfolders, branching out from a root folder",
                "Every folder can only ever contain exactly one file",
                "Folders are always stored in alphabetical order only",
                "Folders cannot be nested inside other folders"
              ],
              "correct": 0,
              "explanation": "A root folder branching into subfolders, which can branch further, is exactly the same shape as a tree structure."
            },
            "bonus": {
              "question": "Which of these is an example of a tree structure?",
              "choices": [
                "A company's organizational chart branching into departments",
                "A single number stored in a variable",
                "A shuffled deck of playing cards",
                "A single stack of dinner plates"
              ],
              "correct": 0,
              "explanation": "An organizational chart branches from one person down through departments and teams, matching a tree's shape."
            }
          }
        ]
      },
      {
        "id": "software-oop-basics",
        "title": "Object-Oriented Programming Basics",
        "icon": "\ud83e\udde9",
        "intro": [
          "This lesson covers object oriented programming, a way of structuring code around objects that bundle data and behavior together. By the end, you will understand what a class and an object are, what a method is, what inheritance is, what encapsulation is, and what a keyword like this or self refers to.",
          "A class is a blueprint, and an object is a specific instance created from that blueprint. A Dog class describes what any dog is in general, while a specific dog named Rex, created from that class, is an object.",
          "A method is a function that belongs to a class and is meant to be called on the objects created from it. A Car class might have a startEngine method, which is tied directly to a specific car object's own data, like that car's current engine state.",
          "Inheritance lets a new class build on an existing one, reusing its structure and behavior instead of starting from scratch. A SportsCar class can inherit from a general Car class, reusing everything a car already does while adding its own extra features.",
          "Encapsulation means keeping an object's internal details hidden and controlled, rather than leaving them open to be changed by anything. A BankAccount class might hide its balance and only allow changes through a validated deposit method, preventing things like a negative deposit.",
          "Inside a method, a keyword like this or self refers to the specific object the method is currently running on. This lets a withdraw method, for example, check and update that particular account's own balance, rather than some other account's.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "classes-objects",
            "easy": {
              "question": "What is the difference between a class and an object?",
              "choices": [
                "A class is a blueprint, an object is a specific instance made from it",
                "A class and an object are two names for the exact same thing",
                "An object is a blueprint, a class is a specific instance made from it",
                "A class can only ever create one single object"
              ],
              "correct": 0,
              "explanation": "A class defines the blueprint, like a cookie cutter, while an object is an actual instance created from that blueprint."
            },
            "hard": {
              "question": "Why might a game use a class called Character instead of writing separate code for every character?",
              "choices": [
                "Each character can be created from the same blueprint with different details",
                "Classes only allow a program to have exactly one object ever",
                "Writing separate code for each character is required by every language",
                "Classes prevent a program from creating more than one type of object"
              ],
              "correct": 0,
              "explanation": "A class lets you reuse the same structure and behavior for many characters, each with its own specific details."
            },
            "bonus": {
              "question": "Which of these is an example of an object, not a class?",
              "choices": [
                "A specific dog object named Rex",
                "The general blueprint that defines a Dog",
                "Simply the word class by itself",
                "A general purpose programming language"
              ],
              "correct": 0,
              "explanation": "Rex is one specific instance created from the Dog blueprint, which makes Rex an object rather than the class."
            }
          },
          {
            "id": "methods",
            "easy": {
              "question": "What is a method in object oriented programming?",
              "choices": [
                "A function that belongs to a class",
                "A type of computer hardware",
                "A value stored in a variable",
                "A common type of file extension"
              ],
              "correct": 0,
              "explanation": "A method is a function defined inside a class, meant to be called on the objects created from that class."
            },
            "hard": {
              "question": "Why might a Car class have a method called startEngine, instead of a plain standalone function?",
              "choices": [
                "The method is tied directly to a specific car object and its own data",
                "Methods can only ever be used one single time",
                "Standalone functions are not allowed in any programming language",
                "Methods always run automatically with no need to call them"
              ],
              "correct": 0,
              "explanation": "A method operates on a particular object's own data, like that car's engine state, rather than being generic and detached."
            },
            "bonus": {
              "question": "Which of these describes calling a method on an object?",
              "choices": [
                "Telling a car object to start its engine",
                "Permanently deleting the entire Car class",
                "Creating a brand new programming language",
                "Turning off the entire computer system"
              ],
              "correct": 0,
              "explanation": "Calling a method means running that behavior on a particular object, like telling one specific car to start."
            }
          },
          {
            "id": "inheritance",
            "easy": {
              "question": "What does 'inheritance' mean in object oriented programming?",
              "choices": [
                "A class can be based on another class, reusing its behavior",
                "Every class must be written completely from scratch",
                "Objects automatically inherit money from other objects",
                "Inheritance means deleting a class permanently"
              ],
              "correct": 0,
              "explanation": "Inheritance lets a new class build on an existing one, reusing its structure and behavior instead of starting over."
            },
            "hard": {
              "question": "Why might a SportsCar class inherit from a general Car class?",
              "choices": [
                "It reuses shared car behavior while adding its own extra features",
                "Inheritance requires deleting the original Car class entirely",
                "A SportsCar can no longer be considered a car at all",
                "Inheritance is only allowed between unrelated classes"
              ],
              "correct": 0,
              "explanation": "SportsCar can reuse everything a Car already does, like starting the engine, while adding sports specific features on top."
            },
            "bonus": {
              "question": "Which relationship is a good fit for inheritance?",
              "choices": [
                "A SavingsAccount class inheriting from a general BankAccount class",
                "A single number inheriting from a piece of text",
                "A file inheriting from a folder",
                "A password inheriting from a username"
              ],
              "correct": 0,
              "explanation": "A savings account is a specific kind of bank account, so building it on top of a shared BankAccount class fits naturally."
            }
          },
          {
            "id": "encapsulation",
            "easy": {
              "question": "What does 'encapsulation' mean in object oriented programming?",
              "choices": [
                "Keeping an object's internal details hidden and controlled",
                "Making every single piece of data completely public",
                "Deleting unused classes automatically",
                "Combining every class into one giant file"
              ],
              "correct": 0,
              "explanation": "Encapsulation bundles an object's data with controlled ways to access it, hiding internal details from outside code."
            },
            "hard": {
              "question": "Why might a BankAccount class hide its balance and only allow changes through a deposit method?",
              "choices": [
                "It can control and validate how the balance changes",
                "Hiding it means the account can never be used",
                "Encapsulation always requires deleting the balance entirely",
                "Methods cannot access an object's own data"
              ],
              "correct": 0,
              "explanation": "Routing changes through a controlled method lets the class validate them, like preventing a negative deposit."
            },
            "bonus": {
              "question": "Which situation shows good encapsulation?",
              "choices": [
                "A class only allows its balance to change through a validated method",
                "Any part of the program can directly edit the balance with no checks",
                "The balance is stored as plain, unprotected public text",
                "The class has no data of its own at all"
              ],
              "correct": 0,
              "explanation": "Restricting changes to a validated method, rather than letting anything edit the data directly, is exactly what encapsulation provides."
            }
          },
          {
            "id": "this-self",
            "easy": {
              "question": "In many object oriented languages, what does a keyword like 'this' or 'self' refer to inside a method?",
              "choices": [
                "The specific object the method is currently running on",
                "The name of the programming language itself",
                "A completely random object chosen automatically",
                "The very first object ever created by the program"
              ],
              "correct": 0,
              "explanation": "Inside a method, this or self refers to the particular object it was called on, letting the method access that object's own data."
            },
            "hard": {
              "question": "Why does a method need a way to refer to 'this' or 'self' object?",
              "choices": [
                "So it can read or change that specific object's own data",
                "Methods never actually need to access any object's data",
                "It permanently renames the class to This",
                "It deletes every other object in the program"
              ],
              "correct": 0,
              "explanation": "Without a reference to the current object, a method would have no way to know whose data it should be working with."
            },
            "bonus": {
              "question": "Which situation shows 'this' or 'self' being used correctly?",
              "choices": [
                "A withdraw method checking this account's own current balance",
                "A method that deletes every object in the entire program",
                "A method that only ever prints the word self",
                "A class with no methods at all"
              ],
              "correct": 0,
              "explanation": "Checking this account's own balance inside a method is a direct, natural use of referring to the current object."
            }
          }
        ]
      },
      {
        "id": "software-databases",
        "title": "Databases & SQL Basics",
        "icon": "\ud83d\uddc4\ufe0f",
        "intro": [
          "This lesson covers the basics of databases, the systems most apps rely on to store and organize their data. By the end, you will understand what a database is, what tables, rows, and columns are, what a primary key does, what a SQL query does, and what a relationship between tables means.",
          "A database is an organized system for storing and retrieving data, built to handle far more than a single plain text file could manage. Apps use databases because they can reliably organize, search, and update large amounts of structured data, like millions of user accounts.",
          "Data in a database is typically organized into tables, where each row represents one record, like a single user, and each column represents one attribute of that record, like a name or an email address. A users table, for example, might have a row for every user and a column for each detail about them.",
          "A primary key is a unique value that identifies each row in a table, so no two rows can ever be mistaken for one another. A users table often uses a unique ID as its primary key instead of a name, since multiple users could easily share the same name.",
          "A SQL query, like a SELECT statement, retrieves data from a database table. Adding a WHERE clause filters those results down to only the rows that match a specific condition, like finding every user older than 30.",
          "A relationship between two tables lets rows in one table reference related rows in another. An orders table might store just a customer ID rather than repeating that customer's full details in every single order, linking back to the customer's own row instead.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-a-database",
            "easy": {
              "question": "What is a database, in simple terms?",
              "choices": [
                "An organized system for storing and retrieving data",
                "A single file that can only hold one number",
                "A type of computer virus",
                "A brand of programming language"
              ],
              "correct": 0,
              "explanation": "A database is built specifically to store, organize, and quickly retrieve structured data, unlike a plain text file."
            },
            "hard": {
              "question": "Why might an app use a database instead of just saving everything to a plain text file?",
              "choices": [
                "Databases are built to organize, search, and update data reliably",
                "Plain text files are always faster for every possible use",
                "Databases cannot store more than one piece of information",
                "Text files are required by law for storing user data"
              ],
              "correct": 0,
              "explanation": "Databases are optimized for organizing, searching, and reliably updating structured data at scale, which plain text files struggle with."
            },
            "bonus": {
              "question": "Which of these is a typical use for a database?",
              "choices": [
                "Storing millions of user accounts for an app",
                "Displaying a single static image",
                "Playing a sound effect",
                "Charging a laptop battery"
              ],
              "correct": 0,
              "explanation": "Storing and managing large amounts of structured data, like millions of accounts, is exactly what databases are built for."
            }
          },
          {
            "id": "tables-rows-columns",
            "easy": {
              "question": "In a database table, what does a row typically represent?",
              "choices": [
                "A single record, like one user",
                "The name of the entire table",
                "A type of computer hardware",
                "A specific programming language"
              ],
              "correct": 0,
              "explanation": "Each row in a table usually represents one individual record, such as one user's information."
            },
            "hard": {
              "question": "Why might a users table have separate columns for name, email, and age?",
              "choices": [
                "Each column stores one specific piece of information about every user",
                "Columns are only used for storing images",
                "A table can only ever have a single column",
                "Columns store the entire database in one place"
              ],
              "correct": 0,
              "explanation": "Each column represents one attribute, so every row consistently stores a name, an email, and an age in the same structure."
            },
            "bonus": {
              "question": "In a table of orders, which of these would most likely be a single row?",
              "choices": [
                "One specific customer's order, with its own details",
                "The name of the entire orders table",
                "The database software itself",
                "A programming language"
              ],
              "correct": 0,
              "explanation": "A row holds one individual record, so a single customer's order fits naturally as one row in the table."
            }
          },
          {
            "id": "primary-keys",
            "easy": {
              "question": "What is a 'primary key' in a database table?",
              "choices": [
                "A unique value that identifies each row in a table",
                "A password used to log into the database",
                "A type of computer chip",
                "The very first column in any table"
              ],
              "correct": 0,
              "explanation": "A primary key uniquely identifies each row, ensuring no two rows can be mistaken for one another."
            },
            "hard": {
              "question": "Why might a users table use a unique user ID as its primary key, instead of using someone's name?",
              "choices": [
                "Names are not guaranteed to be unique, but an ID can be",
                "Primary keys are not allowed to be numbers",
                "Every table is required to use a name as its key",
                "IDs cannot uniquely identify anything at all"
              ],
              "correct": 0,
              "explanation": "Multiple users could share the same name, but a unique ID guarantees each row can always be told apart."
            },
            "bonus": {
              "question": "Which of these would make a poor choice for a primary key?",
              "choices": [
                "A customer's first name, which many people can share",
                "A unique, automatically generated order number",
                "A unique product ID assigned by the system",
                "A unique account number assigned to each user"
              ],
              "correct": 0,
              "explanation": "A first name can easily repeat across multiple people, making it unreliable as a value meant to be unique."
            }
          },
          {
            "id": "sql-queries",
            "easy": {
              "question": "What does a SQL 'SELECT' statement generally do?",
              "choices": [
                "It retrieves data from a database table",
                "It permanently deletes an entire database",
                "It creates a brand new programming language",
                "It turns off the computer"
              ],
              "correct": 0,
              "explanation": "SELECT is the standard way to retrieve, or query, data from one or more tables in a database."
            },
            "hard": {
              "question": "Why might a query use a WHERE clause, like 'WHERE age > 18'?",
              "choices": [
                "To filter results down to only the rows that match a condition",
                "WHERE clauses always delete every row in the table",
                "WHERE clauses are only used to rename a table",
                "A WHERE clause is required to create a new table"
              ],
              "correct": 0,
              "explanation": "A WHERE clause filters the results, returning only the rows that satisfy the given condition, like being older than 18."
            },
            "bonus": {
              "question": "Which SQL statement would retrieve every user older than 30?",
              "choices": [
                "SELECT * FROM users WHERE age > 30",
                "DELETE FROM users WHERE age > 30",
                "CREATE TABLE users",
                "DROP TABLE users"
              ],
              "correct": 0,
              "explanation": "SELECT with a WHERE clause is exactly how you would retrieve only the rows matching a specific condition like age."
            }
          },
          {
            "id": "relationships",
            "easy": {
              "question": "What does it mean for two database tables to have a 'relationship'?",
              "choices": [
                "Rows in one table can reference related rows in another table",
                "The two tables must always have the exact same columns",
                "Relationships mean the tables cannot be used together at all",
                "Only one table in a database is ever allowed to exist"
              ],
              "correct": 0,
              "explanation": "A relationship lets rows in one table point to related rows in another, like an order referencing which customer placed it."
            },
            "hard": {
              "question": "Why might an orders table store a customer ID instead of repeating the full customer details in every order?",
              "choices": [
                "It avoids duplicating the same customer information over and over",
                "Storing an ID means the order has no connection to any customer",
                "Repeating full details in every row is required by every database",
                "Customer IDs cannot be used to look up any other information"
              ],
              "correct": 0,
              "explanation": "Referencing a customer ID avoids repeating the same name and address for every single order that customer places."
            },
            "bonus": {
              "question": "Which of these describes a relationship between two tables?",
              "choices": [
                "An orders table storing the customer ID of who placed each order",
                "A table with absolutely no columns at all",
                "Two tables that share no connection whatsoever",
                "A single table that exists completely on its own"
              ],
              "correct": 0,
              "explanation": "Storing a customer ID inside the orders table is exactly how a relationship links related rows across two tables."
            }
          }
        ]
      },
      {
        "id": "software-security-basics",
        "title": "Security Basics for Developers",
        "icon": "\ud83d\udd12",
        "intro": [
          "This lesson covers security basics every developer should know, the kinds of risks that show up constantly in real software. By the end, you will understand why passwords are hashed, what HTTPS protects against, what SQL injection is, what cross site scripting is, and what the principle of least privilege means.",
          "Secure systems store a hashed version of your password rather than the password itself, so that even if the stored data is ever exposed, the original passwords stay protected. A hash is considered one way, meaning there is no practical way to turn it back into the original password.",
          "HTTPS encrypts data as it travels over the network, protecting it from anyone who might intercept the connection. Submitting a password over plain, unencrypted HTTP is risky, since anyone intercepting that connection could read it in plain text.",
          "SQL injection tricks a database into running unintended commands by sneaking them through unchecked user input, like a login form. Building queries with raw user input is risky, since a user could type something that changes the meaning of the query itself.",
          "Cross site scripting, or XSS, injects malicious script into a webpage that then runs for other visitors. A comment section that displays user input without checking it is a common risk, since a hidden malicious script could run for everyone who views that comment.",
          "The principle of least privilege means giving a system or user only the access they actually need, nothing more. A website's database account might only have read access, rather than full administrator access, so any compromise stays limited.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "passwords-hashing",
            "easy": {
              "question": "Why do secure systems store a 'hash' of your password instead of the password itself?",
              "choices": [
                "If the database is ever exposed, the actual passwords stay protected",
                "Hashing makes passwords load faster on every login screen",
                "Hashing is required to make a password longer",
                "Storing a hash means the password no longer works"
              ],
              "correct": 0,
              "explanation": "A hash is a one way transformation, so even if the stored data leaks, the original password is not directly exposed."
            },
            "hard": {
              "question": "Why is a hash considered 'one way', unlike simple encryption that can be reversed with a key?",
              "choices": [
                "There is no practical way to reverse a hash",
                "One way hashes can always be reversed instantly by anyone",
                "A hash is just the password written backward",
                "Hashing deletes the password so login stops working"
              ],
              "correct": 0,
              "explanation": "A good hash function is designed so that reversing it back to the original input is not practically feasible."
            },
            "bonus": {
              "question": "Which practice best protects user passwords in a system's database?",
              "choices": [
                "Storing a securely hashed version of each password",
                "Storing every password as plain, readable text",
                "Emailing every user's password to the administrator",
                "Writing all passwords into a public log file"
              ],
              "correct": 0,
              "explanation": "Storing a securely hashed version, rather than the plain password, is the standard way to protect users if data ever leaks."
            }
          },
          {
            "id": "https-encryption",
            "easy": {
              "question": "What does HTTPS encryption protect against?",
              "choices": [
                "Someone intercepting and reading data as it travels over the network",
                "A computer overheating during normal use",
                "A hard drive running out of storage space",
                "A monitor displaying the wrong colors"
              ],
              "correct": 0,
              "explanation": "HTTPS encrypts data in transit, so anyone intercepting the connection cannot read the actual content being sent."
            },
            "hard": {
              "question": "Why is submitting a password over plain HTTP, instead of HTTPS, risky?",
              "choices": [
                "Anyone intercepting the connection could read the password in plain text",
                "HTTP automatically encrypts every password for you",
                "Plain HTTP is actually more secure than HTTPS in every case",
                "Passwords cannot be sent over HTTP at all"
              ],
              "correct": 0,
              "explanation": "Without encryption, data sent over plain HTTP can be read by anyone able to intercept the network traffic."
            },
            "bonus": {
              "question": "Which of these indicates a website connection is encrypted?",
              "choices": [
                "The address bar shows https and a padlock icon",
                "The page loads instantly with no delay at all",
                "The website has a colorful logo",
                "The page contains a contact form"
              ],
              "correct": 0,
              "explanation": "The https prefix and padlock icon are the standard signals that the connection to that site is encrypted."
            }
          },
          {
            "id": "sql-injection",
            "easy": {
              "question": "What is a 'SQL injection' attack, in simple terms?",
              "choices": [
                "Tricking a database into running unintended commands through user input",
                "A type of virus that only affects printers",
                "A method for making a database run faster",
                "A way to permanently back up a database"
              ],
              "correct": 0,
              "explanation": "SQL injection sneaks malicious database commands into a query through unchecked user input, like a login form."
            },
            "hard": {
              "question": "Why does building SQL queries with raw, unchecked user input create a security risk?",
              "choices": [
                "A user could type input that changes the meaning of the query itself",
                "Raw input always makes queries run faster with no downside",
                "Databases automatically reject any query built from user input",
                "User input can never be included in a query at all"
              ],
              "correct": 0,
              "explanation": "If user input is inserted directly into a query without care, it can be crafted to alter what the query actually does."
            },
            "bonus": {
              "question": "Which practice helps prevent SQL injection attacks?",
              "choices": [
                "Using parameterized queries instead of directly inserting raw user input",
                "Displaying every database error message directly to users",
                "Storing every password as plain, unprotected text",
                "Allowing any user input to run directly as a command"
              ],
              "correct": 0,
              "explanation": "Parameterized queries keep user input separate from the query structure, preventing it from changing the query's meaning."
            }
          },
          {
            "id": "xss",
            "easy": {
              "question": "What is 'cross site scripting', or XSS, in simple terms?",
              "choices": [
                "Injecting malicious script into a webpage that other users then load",
                "A method for making a webpage load faster",
                "A way to permanently delete a website",
                "A type of computer hardware failure"
              ],
              "correct": 0,
              "explanation": "XSS involves sneaking malicious script into a page, often through unchecked input, so it runs in other visitors' browsers."
            },
            "hard": {
              "question": "Why is a comment section that displays user input without checking it a common XSS risk?",
              "choices": [
                "A visitor could submit a comment containing a hidden malicious script",
                "Comment sections are never actually shown to other users",
                "XSS can only happen through a website's own source code",
                "Displaying user text always removes any risk automatically"
              ],
              "correct": 0,
              "explanation": "If a comment's raw content is displayed without checking it, a malicious script hidden inside could run for every visitor who views it."
            },
            "bonus": {
              "question": "Which practice helps prevent XSS attacks?",
              "choices": [
                "Properly escaping user submitted content before displaying it",
                "Displaying all user input directly with no checks at all",
                "Turning off HTTPS entirely on the website",
                "Storing every password as plain, unprotected text"
              ],
              "correct": 0,
              "explanation": "Escaping user content ensures it displays as plain text rather than being run as active script in the browser."
            }
          },
          {
            "id": "least-privilege",
            "easy": {
              "question": "What does the security idea of 'least privilege' mean?",
              "choices": [
                "Giving a system or user only the access they actually need",
                "Giving every user complete access to everything by default",
                "Removing all passwords from a system entirely",
                "Allowing only one single person to ever use a system"
              ],
              "correct": 0,
              "explanation": "Least privilege means granting only the minimum access necessary, limiting what could go wrong if something is compromised."
            },
            "hard": {
              "question": "Why might a website's database account only have read access, instead of full administrator access?",
              "choices": [
                "It limits potential damage if that account is ever compromised",
                "Read only accounts are always faster than administrator accounts",
                "Administrator access is required for a website to load at all",
                "Limiting access always breaks the website completely"
              ],
              "correct": 0,
              "explanation": "If a limited account is compromised, the damage is contained, since it never had the broader access to begin with."
            },
            "bonus": {
              "question": "Which situation best reflects the principle of least privilege?",
              "choices": [
                "A support employee only having access to the tools their job requires",
                "Every employee automatically having full administrator access",
                "Removing all access controls from every system",
                "Giving customers direct access to the internal database"
              ],
              "correct": 0,
              "explanation": "Limiting an employee's access to exactly what their role requires, no more, is a direct example of least privilege."
            }
          }
        ]
      },
      {
        "id": "software-algorithms-big-o",
        "title": "Algorithms & Big O Basics",
        "icon": "\ud83d\udcc8",
        "intro": [
          "This lesson covers the basics of algorithms, the step by step processes that power almost everything a program does. By the end, you will understand what an algorithm is, how searching works, how sorting works, what Big O notation describes, and the tradeoff between time and space.",
          "An algorithm is simply a step by step set of instructions for solving a problem, similar to following a recipe's steps in order to bake a cake. Two different algorithms can both solve the same problem correctly while still being meaningfully different in how much time or memory they use.",
          "A linear search checks each item in a list one by one until it finds a match. A binary search can find an item in a sorted list much faster, since it repeatedly cuts the remaining search area in half instead of checking every item in order.",
          "A sorting algorithm arranges a list's items into a specific order, like names into alphabetical order. As a dataset grows larger, using a faster sorting algorithm instead of a simple one can save a significant amount of time.",
          "Big O notation describes how an algorithm's time or resource use grows as its input size grows. An algorithm that is O of n squared can become dramatically slower on large inputs compared to one that is O of n, which is exactly the kind of comparison Big O notation is used for.",
          "Algorithms often face a tradeoff between time and space, where using more memory can make something run faster. Caching, or storing a precomputed result in memory, is a common example, since looking up a stored result is often faster than recalculating it.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-an-algorithm",
            "easy": {
              "question": "What is an algorithm, in simple terms?",
              "choices": [
                "A step by step way to solve a problem",
                "A single number stored in a computer",
                "A specific type of computer hardware",
                "A specific brand of programming language"
              ],
              "correct": 0,
              "explanation": "An algorithm is simply a defined sequence of steps for solving a problem or completing a task."
            },
            "hard": {
              "question": "Why might two different algorithms that both sort a list correctly still be considered meaningfully different?",
              "choices": [
                "They can take very different amounts of time or memory to run",
                "Correct algorithms are always identical in every way",
                "Only one correct algorithm can ever exist for any task",
                "Sorting a list only ever requires a single possible method"
              ],
              "correct": 0,
              "explanation": "Two algorithms can reach the same correct result while differing significantly in speed or memory use."
            },
            "bonus": {
              "question": "Which of these is an everyday example of following an algorithm?",
              "choices": [
                "Following a recipe's steps to bake a cake",
                "A single random number chosen at random",
                "A photo saved on your phone",
                "A brand name printed on a laptop"
              ],
              "correct": 0,
              "explanation": "A recipe is a clear, ordered set of steps, which is exactly what an algorithm is in everyday terms."
            }
          },
          {
            "id": "searching",
            "easy": {
              "question": "What does a 'linear search' do?",
              "choices": [
                "It checks each item one by one for a match",
                "It instantly knows the answer with no checking at all",
                "It deletes every item stored in the list",
                "It only works on a list of exactly one item"
              ],
              "correct": 0,
              "explanation": "A linear search simply checks items in order, one at a time, until it finds what it is looking for."
            },
            "hard": {
              "question": "Why can a 'binary search' find an item in a sorted list faster than a linear search?",
              "choices": [
                "It repeatedly cuts the search area in half each step",
                "Binary search always checks every single item no matter what",
                "Linear search is only usable on an unsorted list",
                "Binary search requires the list to be completely empty"
              ],
              "correct": 0,
              "explanation": "By eliminating half the remaining possibilities each step, binary search reaches the answer in far fewer checks."
            },
            "bonus": {
              "question": "Which is a requirement for binary search to work correctly?",
              "choices": [
                "The list must already be sorted",
                "The list must contain exactly one item",
                "The list must be completely empty",
                "The list must be sorted from newest to oldest"
              ],
              "correct": 0,
              "explanation": "Binary search relies on the list being sorted, so it can safely eliminate half the remaining items each step."
            }
          },
          {
            "id": "sorting",
            "easy": {
              "question": "What does a sorting algorithm do?",
              "choices": [
                "It arranges items in a list into a specific order",
                "It permanently deletes items from a list",
                "It searches the internet for information",
                "It connects a computer to Wi-Fi"
              ],
              "correct": 0,
              "explanation": "A sorting algorithm rearranges a list's items into order, like numbers from smallest to largest."
            },
            "hard": {
              "question": "Why might a large dataset use a faster sorting algorithm instead of a slower, simpler one?",
              "choices": [
                "A faster algorithm can save real time at scale",
                "Simple algorithms always sort data incorrectly",
                "Sorting speed has no real effect on performance",
                "Faster algorithms cannot sort more than 10 items"
              ],
              "correct": 0,
              "explanation": "As datasets grow, the difference between a slow and a fast sorting algorithm becomes far more significant."
            },
            "bonus": {
              "question": "Which task is a sorting algorithm meant to accomplish?",
              "choices": [
                "Arranging a list of names into alphabetical order",
                "Connecting a computer to a printer",
                "Deleting a folder from a hard drive",
                "Charging a laptop battery"
              ],
              "correct": 0,
              "explanation": "Arranging names into alphabetical order is a classic, everyday example of what a sorting algorithm does."
            }
          },
          {
            "id": "big-o-notation",
            "easy": {
              "question": "What does Big O notation generally describe?",
              "choices": [
                "How an algorithm's resource use grows with input size",
                "The exact number of lines of code in a program",
                "The brand of computer an algorithm ran on",
                "The color scheme used in a code editor"
              ],
              "correct": 0,
              "explanation": "Big O notation describes how an algorithm's performance scales as the size of its input grows larger."
            },
            "hard": {
              "question": "Why might a programmer care that one algorithm is O(n) while another is O(n squared)?",
              "choices": [
                "The O(n squared) algorithm can slow down dramatically on large inputs",
                "Big O notation has no real connection to speed",
                "O(n squared) always runs faster than O(n)",
                "Both notations always mean the exact same growth rate"
              ],
              "correct": 0,
              "explanation": "An O(n squared) algorithm's time grows much faster than O(n) as input size increases, which matters a great deal at scale."
            },
            "bonus": {
              "question": "Which situation shows Big O notation being useful?",
              "choices": [
                "Comparing how two algorithms scale as data grows huge",
                "Choosing what color to paint an office wall",
                "Deciding which font to use in a document",
                "Picking a name for a new variable"
              ],
              "correct": 0,
              "explanation": "Comparing how algorithms scale with growing input is exactly the practical purpose Big O notation serves."
            }
          },
          {
            "id": "time-vs-space",
            "easy": {
              "question": "In algorithm design, what is the tradeoff between 'time' and 'space' complexity?",
              "choices": [
                "Using more memory can sometimes make an algorithm faster",
                "Time and space complexity always move together",
                "Space complexity only applies to algorithms that never run",
                "Time complexity has no connection to memory usage"
              ],
              "correct": 0,
              "explanation": "Algorithms often trade memory for speed, storing extra information to avoid repeating slow calculations."
            },
            "hard": {
              "question": "Why might an algorithm intentionally store extra precomputed results in memory?",
              "choices": [
                "Looking up a stored result is often faster than recalculating it",
                "Storing extra data always makes an algorithm slower",
                "Precomputed results are never allowed to be reused",
                "Memory usage never affects an algorithm's speed"
              ],
              "correct": 0,
              "explanation": "Trading some memory to store precomputed results can save significant time compared to recalculating them repeatedly."
            },
            "bonus": {
              "question": "Which situation reflects a time versus space tradeoff?",
              "choices": [
                "Caching results so they need not be recalculated",
                "Choosing a variable name for a piece of code",
                "Picking a color for a user interface button",
                "Renaming a file on your computer"
              ],
              "correct": 0,
              "explanation": "Caching trades additional memory use for faster access later, which is a direct example of a time and space tradeoff."
            }
          }
        ]
      },
      {
        "id": "software-functional-programming",
        "title": "Functional Programming Basics",
        "icon": "\ud83e\uddee",
        "intro": [
          "This lesson covers functional programming, a style of writing code built around functions that avoid changing outside data. By the end, you will understand what a pure function is, what immutability means, what map, filter, and reduce do, what a higher order function is, and what recursion is.",
          "A pure function always returns the same output for the same input and never changes anything outside itself. This makes pure functions easier to test and reason about, since calling one repeatedly with the same input never produces a surprise.",
          "Immutability means a value cannot be changed once created, so instead of modifying it, you create a new value with the change applied. This avoids bugs where one part of a program accidentally changes data that another part still expects unchanged.",
          "Map, filter, and reduce are functions that transform a list without writing a manual loop. Map applies a function to every item, filter keeps only items matching a condition, and reduce combines every item into a single result.",
          "A higher order function either takes another function as an argument or returns one. Passing a comparison function into a sort routine is a common example, letting the same sort logic support many different orderings.",
          "Recursion is when a function calls itself to solve a smaller version of the same problem, until it reaches a simple base case. Calculating a factorial by multiplying a number by the factorial of one less than itself is a classic recursive example.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "pure-functions",
            "easy": {
              "question": "What is a 'pure function'?",
              "choices": [
                "A function that always returns the same output for the same input",
                "A function that changes a random variable each time",
                "A function that can never accept any input",
                "A function written only in one specific language"
              ],
              "correct": 0,
              "explanation": "A pure function is deterministic and produces no outside effects, always giving the same result for the same input."
            },
            "hard": {
              "question": "Why are pure functions generally easier to test than functions with side effects?",
              "choices": [
                "Their result depends only on their input, with nothing else to account for",
                "Pure functions are not allowed to be tested at all",
                "Testing pure functions always requires a live server",
                "Pure functions change randomly, so every test is different"
              ],
              "correct": 0,
              "explanation": "Since a pure function's output depends only on its input, a test only needs to check that one relationship."
            },
            "bonus": {
              "question": "Which of these describes a pure function?",
              "choices": [
                "Adding two numbers and returning the sum, changing nothing else",
                "Saving a value to a file every time it runs",
                "Printing a random number to the screen",
                "Deleting a file as a side effect of running"
              ],
              "correct": 0,
              "explanation": "Adding two numbers and returning the result, with no other effect, is a textbook example of a pure function."
            }
          },
          {
            "id": "immutability",
            "easy": {
              "question": "What does 'immutability' mean for a value in programming?",
              "choices": [
                "Once created, the value cannot be changed",
                "The value changes automatically every second",
                "The value can only ever be a number",
                "The value is deleted the moment it is created"
              ],
              "correct": 0,
              "explanation": "An immutable value stays fixed once created, so any change produces a new value instead of altering the original."
            },
            "hard": {
              "question": "Why might immutability help prevent bugs in a program with many moving parts?",
              "choices": [
                "No part of the program can unexpectedly change data another part relies on",
                "Immutable values are always slower to read than mutable ones",
                "Immutability means a program can never store any data",
                "Mutable values are always safer than immutable ones"
              ],
              "correct": 0,
              "explanation": "Since an immutable value cannot change underneath you, other code relying on it stays safe from unexpected edits."
            },
            "bonus": {
              "question": "Which action reflects an immutable approach to updating a list?",
              "choices": [
                "Creating a new list with the change, instead of editing the original",
                "Directly editing the original list in place every time",
                "Deleting the list entirely instead of updating it",
                "Ignoring the update and keeping the old list unchanged"
              ],
              "correct": 0,
              "explanation": "Creating a new list with the change applied, rather than editing the original, is the core idea behind immutability."
            }
          },
          {
            "id": "map-filter-reduce",
            "easy": {
              "question": "What does 'map' do when applied to a list?",
              "choices": [
                "It applies a function to every item and returns a new list",
                "It permanently deletes every item in the list",
                "It sorts the list into alphabetical order",
                "It removes every item that fails a condition"
              ],
              "correct": 0,
              "explanation": "Map transforms each item using a given function, producing a new list of the results."
            },
            "hard": {
              "question": "Why might a developer use 'filter' instead of a manual loop to remove unwanted items?",
              "choices": [
                "It expresses the intent clearly with less code to write and read",
                "Filter can only ever remove every single item in a list",
                "Manual loops are always faster than using filter",
                "Filter is not able to check any kind of condition"
              ],
              "correct": 0,
              "explanation": "Filter directly expresses the intent, keeping only matching items, without the extra bookkeeping a manual loop requires."
            },
            "bonus": {
              "question": "What does 'reduce' typically do to a list?",
              "choices": [
                "It combines every item into a single result",
                "It duplicates every item in the list",
                "It converts every item into a random number",
                "It deletes the entire list with no result"
              ],
              "correct": 0,
              "explanation": "Reduce combines all the items in a list down to one accumulated result, like a running total."
            }
          },
          {
            "id": "higher-order-functions",
            "easy": {
              "question": "What is a 'higher order function'?",
              "choices": [
                "A function that takes or returns another function",
                "A function that can only return a number",
                "A function that never accepts any arguments",
                "A function that only runs once ever"
              ],
              "correct": 0,
              "explanation": "A higher order function either accepts a function as an argument, returns one, or both."
            },
            "hard": {
              "question": "Why might a sort routine accept a custom comparison function as an argument?",
              "choices": [
                "It lets the same sort logic support many different orderings",
                "Passing a function into another function is never allowed",
                "A sort routine can only ever sort numbers",
                "Comparison functions cannot affect how sorting works"
              ],
              "correct": 0,
              "explanation": "Accepting a comparison function lets one general sort routine be reused for numbers, names, dates, or any custom order."
            },
            "bonus": {
              "question": "Which of these is an example of a higher order function?",
              "choices": [
                "A function that takes another function and calls it twice",
                "A function that only ever returns the number zero",
                "A function with no parameters or return value",
                "A function that prints a fixed message every time"
              ],
              "correct": 0,
              "explanation": "Accepting another function as an argument and calling it is a direct example of a higher order function."
            }
          },
          {
            "id": "recursion",
            "easy": {
              "question": "What is recursion, in simple terms?",
              "choices": [
                "A function calling itself on a smaller problem",
                "A function that can never call any other function",
                "A type of loop that never actually repeats",
                "A function that deletes itself after running"
              ],
              "correct": 0,
              "explanation": "Recursion solves a problem by having a function call itself on a smaller piece of that same problem."
            },
            "hard": {
              "question": "Why does a recursive function need a 'base case' to stop calling itself?",
              "choices": [
                "Without one, it would keep calling itself forever",
                "A base case is only needed for functions with no input",
                "Recursive functions are not allowed to ever stop",
                "The base case deletes the function permanently"
              ],
              "correct": 0,
              "explanation": "The base case gives the recursion a simple condition to stop at, preventing it from calling itself endlessly."
            },
            "bonus": {
              "question": "Which problem is a classic example solved using recursion?",
              "choices": [
                "Calculating a factorial by multiplying smaller factorials together",
                "Turning on a computer for the first time",
                "Printing a single fixed line of text",
                "Charging a laptop battery overnight"
              ],
              "correct": 0,
              "explanation": "Calculating a factorial by repeatedly multiplying by one less than the current number is a textbook recursive example."
            }
          }
        ]
      },
      {
        "id": "software-package-managers",
        "title": "Package Managers & Dependencies",
        "icon": "\ud83d\udce6",
        "intro": [
          "This lesson covers package managers and dependencies, the tools and concepts behind reusing other people's code safely. By the end, you will understand what a package is, what a dependency tree is, what semantic versioning means, what a lock file does, and why scanning for vulnerabilities matters.",
          "A package is a bundle of reusable code that someone else has written and published, so you do not have to write that functionality yourself. A package manager installs, updates, and removes these packages for your project automatically.",
          "A dependency tree describes how packages rely on other packages, which rely on still more packages underneath them. A single package you install directly might quietly bring along dozens of other packages it depends on.",
          "Semantic versioning gives each release a number like 2.4.1, where changes to each part signal a different kind of update. A major version change often means something could break, while a small patch update is usually safe.",
          "A lock file records the exact version of every package actually installed, not just the range that was allowed. This ensures everyone working on a project, and the deployed app itself, uses the exact same versions.",
          "Scanning for vulnerabilities checks whether any package your project depends on has a known security problem. Since a project's dependency tree can be large, an automated scan is far more reliable than manually checking every package.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-a-package",
            "easy": {
              "question": "What is a software 'package'?",
              "choices": [
                "A bundle of reusable code that someone else published",
                "A physical box used to ship a computer",
                "A type of computer virus",
                "A single line of code with no real function"
              ],
              "correct": 0,
              "explanation": "A package bundles reusable code that you can install and use, instead of writing that functionality yourself."
            },
            "hard": {
              "question": "Why might a developer install a package instead of writing the same functionality from scratch?",
              "choices": [
                "It saves time by reusing code that already works and is tested",
                "Packages are always slower than writing the same code yourself",
                "Installing a package always breaks the rest of a project",
                "Packages can only ever contain a single line of code"
              ],
              "correct": 0,
              "explanation": "Reusing a well tested package usually saves significant time compared to rebuilding the same functionality from scratch."
            },
            "bonus": {
              "question": "Which of these is an example of using a package?",
              "choices": [
                "Installing a library that formats dates for you",
                "Manually typing every single line of an operating system",
                "Buying a new physical computer",
                "Printing a document on paper"
              ],
              "correct": 0,
              "explanation": "Installing a library, like one that formats dates, is a direct, everyday example of using a package."
            }
          },
          {
            "id": "dependency-trees",
            "easy": {
              "question": "What does a 'dependency tree' describe?",
              "choices": [
                "How packages rely on other packages underneath them",
                "The physical wiring inside a computer",
                "A list of every file on your hard drive",
                "A single package with no connections to any other"
              ],
              "correct": 0,
              "explanation": "A dependency tree shows how the packages you install rely on further packages, forming a branching structure."
            },
            "hard": {
              "question": "Why might installing one package quietly bring along dozens of others?",
              "choices": [
                "That package itself may depend on many smaller packages",
                "Package managers always install every package that ever existed",
                "A single package is only ever allowed to depend on itself",
                "Dependencies are randomly chosen with no real connection"
              ],
              "correct": 0,
              "explanation": "The package you install directly may rely on several of its own dependencies, which can add up quickly."
            },
            "bonus": {
              "question": "Which situation describes a dependency tree in action?",
              "choices": [
                "A web framework pulling in dozens of smaller supporting packages",
                "A single text file with no other files connected to it",
                "A computer with no software installed at all",
                "A single command typed once into a terminal"
              ],
              "correct": 0,
              "explanation": "A framework relying on many smaller packages underneath it is a direct example of a dependency tree in practice."
            }
          },
          {
            "id": "semantic-versioning",
            "easy": {
              "question": "In semantic versioning, like 2.4.1, what does changing the very first number usually signal?",
              "choices": [
                "A major change that could potentially break things",
                "A tiny, always completely safe bug fix",
                "The exact release date of the software",
                "The name of the package's author"
              ],
              "correct": 0,
              "explanation": "The first number in semantic versioning marks a major version, often signaling changes that could break existing code."
            },
            "hard": {
              "question": "Why might a small patch update, like 2.4.1 to 2.4.2, usually be considered safe to install?",
              "choices": [
                "Patch updates typically only include small bug fixes",
                "Patch updates always rewrite the entire package from scratch",
                "Every version number change is exactly equally risky",
                "Patch updates are not allowed to fix any bugs"
              ],
              "correct": 0,
              "explanation": "By convention, patch updates are meant to be small, safe bug fixes rather than major changes to behavior."
            },
            "bonus": {
              "question": "Which version change would most likely introduce a breaking change?",
              "choices": [
                "Going from version 2.4.1 to version 3.0.0",
                "Going from version 2.4.1 to version 2.4.2",
                "Renaming a package with no version change at all",
                "Reinstalling the exact same version again"
              ],
              "correct": 0,
              "explanation": "A jump to a new major version, like 3.0.0, is the signal most associated with potentially breaking changes."
            }
          },
          {
            "id": "lock-files",
            "easy": {
              "question": "What does a 'lock file' record?",
              "choices": [
                "The exact version of every package actually installed",
                "A password required to open the project",
                "A backup of the entire project's source code",
                "The name of the project's original author"
              ],
              "correct": 0,
              "explanation": "A lock file pins down the precise version of every installed package, not just an allowed range."
            },
            "hard": {
              "question": "Why do teams rely on a lock file to keep everyone's installed packages consistent?",
              "choices": [
                "It ensures every developer installs the exact same package versions",
                "Lock files randomly change which versions get installed",
                "Lock files are only used once and then deleted",
                "Every developer is expected to use different versions"
              ],
              "correct": 0,
              "explanation": "Without a lock file, different developers could end up with slightly different versions, causing inconsistent behavior."
            },
            "bonus": {
              "question": "Which situation shows why a lock file matters?",
              "choices": [
                "Preventing a teammate from accidentally installing a newer, untested version",
                "Deleting a project's source code entirely",
                "Changing a package's name without telling anyone",
                "Removing the need for any package manager at all"
              ],
              "correct": 0,
              "explanation": "A lock file keeps everyone on the same tested versions, avoiding surprises from an untested newer release."
            }
          },
          {
            "id": "vulnerability-scanning",
            "easy": {
              "question": "What does scanning a project for 'vulnerabilities' check for?",
              "choices": [
                "Known security problems in the packages a project depends on",
                "Spelling mistakes inside the project's documentation",
                "The physical temperature of the developer's computer",
                "How many total files exist in the project"
              ],
              "correct": 0,
              "explanation": "A vulnerability scan checks whether any dependency has a publicly known security issue that needs fixing."
            },
            "hard": {
              "question": "Why is an automated vulnerability scan more reliable than manually checking every dependency?",
              "choices": [
                "A large dependency tree is hard to check manually for every issue",
                "Automated scans are always slower than checking by hand",
                "Manual checks are more accurate than any automated tool",
                "Vulnerability scans are only useful for a single package"
              ],
              "correct": 0,
              "explanation": "With potentially hundreds of dependencies, an automated scan can check for known issues far more thoroughly than manual review."
            },
            "bonus": {
              "question": "Which situation shows the value of vulnerability scanning?",
              "choices": [
                "Catching a dependency with a known security flaw before it ships",
                "Renaming a variable inside your own code",
                "Choosing a color scheme for a website",
                "Printing a document related to the project"
              ],
              "correct": 0,
              "explanation": "Catching a known security flaw in a dependency before release is exactly what vulnerability scanning is meant to do."
            }
          }
        ]
      },
      {
        "id": "software-apis-deep-dive",
        "title": "APIs & Web Services Deep Dive",
        "icon": "\ud83d\udd17",
        "intro": [
          "This lesson goes deeper into APIs, building on the basics of how software talks to other software over the web. By the end, you will understand the difference between REST and GraphQL, what HTTP methods do, what status codes mean, what rate limiting is, and what a webhook is.",
          "REST and GraphQL are two common styles for building an API. REST typically organizes data around fixed endpoints, while GraphQL lets a client request exactly the specific fields it needs in a single query.",
          "HTTP methods like GET, POST, and DELETE describe the kind of action a request is making. GET typically retrieves data, POST typically creates something new, and DELETE typically removes something.",
          "A status code, like 200 or 404, tells you what happened after a request was made. A 200 usually means success, while a 404 means the requested resource could not be found.",
          "Rate limiting restricts how many requests a client can make to an API within a certain time period. This protects the service from being overwhelmed, whether by accident or by someone deliberately sending too many requests.",
          "A webhook lets one service automatically notify another the moment something happens, instead of that other service constantly asking if anything changed. A payment provider might use a webhook to instantly tell your app that a payment succeeded.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "rest-vs-graphql",
            "easy": {
              "question": "What is a key difference between REST and GraphQL?",
              "choices": [
                "GraphQL lets a client request exactly the fields it needs",
                "REST and GraphQL are simply two names for the same thing",
                "GraphQL cannot be used to request any data at all",
                "REST always returns less data than GraphQL in every case"
              ],
              "correct": 0,
              "explanation": "GraphQL allows a client to specify precisely which fields it wants, while REST typically returns a fixed structure per endpoint."
            },
            "hard": {
              "question": "Why might an app with limited mobile data use GraphQL instead of REST?",
              "choices": [
                "It can request only the specific fields it actually needs",
                "GraphQL always downloads the entire database at once",
                "REST is not able to return any data over a network",
                "GraphQL requires a separate endpoint for every single field"
              ],
              "correct": 0,
              "explanation": "Requesting only the needed fields can reduce the amount of data transferred, which matters on a limited connection."
            },
            "bonus": {
              "question": "Which of these is a typical trait of a REST API?",
              "choices": [
                "Organizing data around separate, fixed endpoints",
                "Letting a client design a completely custom query language",
                "Requiring no network connection to function",
                "Returning a randomly different structure every request"
              ],
              "correct": 0,
              "explanation": "REST APIs typically expose a set of fixed endpoints, each returning a consistent, predictable structure."
            }
          },
          {
            "id": "http-methods",
            "easy": {
              "question": "What does the HTTP method GET typically do?",
              "choices": [
                "Retrieve data from the server",
                "Permanently delete data from the server",
                "Create a brand new resource on the server",
                "Shut down the entire server"
              ],
              "correct": 0,
              "explanation": "GET is the standard method for requesting and retrieving data without changing anything on the server."
            },
            "hard": {
              "question": "Why might an API use POST instead of GET when creating a new user account?",
              "choices": [
                "POST is meant for actions that create or change something",
                "GET is required for every single request an API handles",
                "POST always deletes data instead of creating it",
                "GET and POST always behave in exactly the same way"
              ],
              "correct": 0,
              "explanation": "POST is conventionally used for actions that create or modify data, unlike GET, which is meant to only retrieve it."
            },
            "bonus": {
              "question": "Which HTTP method would you expect to use to remove a resource?",
              "choices": [
                "DELETE",
                "GET",
                "HEAD",
                "OPTIONS"
              ],
              "correct": 0,
              "explanation": "DELETE is the HTTP method conventionally used to remove a specific resource from the server."
            }
          },
          {
            "id": "status-codes",
            "easy": {
              "question": "What does an HTTP status code of 200 generally mean?",
              "choices": [
                "The request succeeded",
                "The requested resource could not be found",
                "The server crashed completely",
                "The client was permanently blocked"
              ],
              "correct": 0,
              "explanation": "A 200 status code is the standard signal that a request was received and handled successfully."
            },
            "hard": {
              "question": "Why is a 404 status code useful feedback for a developer debugging an API call?",
              "choices": [
                "It clearly signals the requested resource does not exist there",
                "A 404 always means the request succeeded perfectly",
                "Status codes never provide any useful information at all",
                "A 404 means the server permanently shut down"
              ],
              "correct": 0,
              "explanation": "A 404 tells the developer specifically that the resource was not found, narrowing down where to look for the problem."
            },
            "bonus": {
              "question": "Which status code range is generally associated with server errors?",
              "choices": [
                "500 to 599",
                "200 to 299",
                "300 to 399",
                "100 to 199"
              ],
              "correct": 0,
              "explanation": "Status codes in the 500 range indicate the server itself encountered an error while handling the request."
            }
          },
          {
            "id": "rate-limiting",
            "easy": {
              "question": "What does 'rate limiting' an API generally do?",
              "choices": [
                "Restrict how many requests a client can make in a period",
                "Permanently block every client from ever connecting",
                "Increase the API's response speed with no limit",
                "Delete a client's account after a single request"
              ],
              "correct": 0,
              "explanation": "Rate limiting caps how many requests a client can make within a given time window, protecting the service."
            },
            "hard": {
              "question": "Why might an API apply rate limiting even to well meaning users?",
              "choices": [
                "It protects the service from being overwhelmed by too many requests",
                "Rate limiting only ever affects users behaving maliciously",
                "Well meaning users are never able to send too many requests",
                "Rate limiting has no real effect on server performance"
              ],
              "correct": 0,
              "explanation": "Even accidental overuse, like a buggy script sending requests in a loop, can overwhelm a service without limits in place."
            },
            "bonus": {
              "question": "Which situation shows rate limiting doing its job?",
              "choices": [
                "Temporarily blocking a client that sent too many requests too fast",
                "Permanently deleting a client's account for using the API once",
                "Slowing down every single request regardless of how many were sent",
                "Allowing unlimited requests from every client at all times"
              ],
              "correct": 0,
              "explanation": "Temporarily limiting a client that exceeds the allowed request rate is exactly what rate limiting is designed to do."
            }
          },
          {
            "id": "webhooks",
            "easy": {
              "question": "What does a 'webhook' let one service do?",
              "choices": [
                "Automatically notify another service when something happens",
                "Permanently delete another service's data",
                "Physically connect two computers with a cable",
                "Print a document to a nearby printer"
              ],
              "correct": 0,
              "explanation": "A webhook lets a service push an automatic notification to another service the moment a specific event occurs."
            },
            "hard": {
              "question": "Why might a payment provider use a webhook instead of making your app repeatedly ask if a payment succeeded?",
              "choices": [
                "It notifies your app instantly, without constant repeated checking",
                "Webhooks are only able to send information once a year",
                "Repeatedly asking is always faster than using a webhook",
                "Webhooks require the payment provider to shut down"
              ],
              "correct": 0,
              "explanation": "A webhook pushes the update the moment it happens, avoiding the need for your app to repeatedly check for changes."
            },
            "bonus": {
              "question": "Which of these is an example of a webhook in use?",
              "choices": [
                "A shipping service notifying your app the moment a package ships",
                "A user manually refreshing a page to check for updates",
                "A developer printing out an API's documentation",
                "A server being physically unplugged from power"
              ],
              "correct": 0,
              "explanation": "Automatically notifying your app the instant a package ships is a classic, practical example of a webhook."
            }
          }
        ]
      },
      {
        "id": "software-testing-deep-dive",
        "title": "Software Testing Deep Dive",
        "icon": "\ud83e\uddea",
        "intro": [
          "This lesson goes deeper into testing practices, building on the basics of why testing matters. By the end, you will understand the difference between unit and integration tests, what mocking is, what test coverage measures, what regression testing is, and what test driven development means.",
          "A unit test checks a single small piece of code in isolation, like one function, while an integration test checks that several pieces work correctly together. Both matter, since a program can pass every unit test while still failing when the pieces are combined.",
          "Mocking replaces a real dependency, like a database or external service, with a fake stand in during a test. This lets a test run quickly and predictably, without relying on something slow or outside your control.",
          "Test coverage measures what percentage of your code actually gets run by your tests. High coverage does not guarantee correctness, but low coverage means large parts of the code have never been checked at all.",
          "Regression testing reruns existing tests after a change, to confirm that something which used to work has not quietly broken. This catches unintended side effects that a new change might have introduced elsewhere.",
          "Test driven development means writing a failing test for a feature before writing the code that implements it. The developer then writes just enough code to make that test pass, repeating this cycle for each new piece of behavior.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "unit-vs-integration",
            "easy": {
              "question": "What does a 'unit test' typically check?",
              "choices": [
                "A single small piece of code in isolation",
                "The entire application running all at once",
                "Only the visual design of a webpage",
                "The physical hardware running the program"
              ],
              "correct": 0,
              "explanation": "A unit test focuses narrowly on one small piece of code, like a single function, tested on its own."
            },
            "hard": {
              "question": "Why might a program pass every unit test but still fail when its pieces run together?",
              "choices": [
                "Unit tests do not check how different pieces interact with each other",
                "Passing a unit test guarantees every other test will also pass",
                "Unit tests always test the entire application at once",
                "Integration problems are impossible if unit tests pass"
              ],
              "correct": 0,
              "explanation": "Unit tests check pieces in isolation, so problems that only appear when pieces interact can slip through undetected."
            },
            "bonus": {
              "question": "Which of these describes an integration test?",
              "choices": [
                "Checking that a payment service correctly talks to a database",
                "Checking a single function's return value in isolation",
                "Checking the color of a single button",
                "Checking that a file was named correctly"
              ],
              "correct": 0,
              "explanation": "Verifying that a payment service and a database work correctly together is a classic example of an integration test."
            }
          },
          {
            "id": "mocking",
            "easy": {
              "question": "What does 'mocking' a dependency during a test generally mean?",
              "choices": [
                "Replacing it with a fake stand in for the test",
                "Deleting that dependency from the project entirely",
                "Running the real dependency at maximum speed",
                "Ignoring the dependency and skipping the test"
              ],
              "correct": 0,
              "explanation": "Mocking substitutes a fake version of a dependency, letting a test run without relying on the real thing."
            },
            "hard": {
              "question": "Why might a test mock a slow external payment service instead of calling the real one?",
              "choices": [
                "It lets the test run quickly and predictably every time",
                "Mocking always makes tests slower than calling the real service",
                "Real services are required for every single test to run",
                "Mocking permanently disables the real payment service"
              ],
              "correct": 0,
              "explanation": "A mock avoids the delay and unpredictability of a real external service, keeping tests fast and consistent."
            },
            "bonus": {
              "question": "Which situation shows a good use of mocking in a test?",
              "choices": [
                "Faking a database response to test error handling reliably",
                "Deleting the database entirely before running any code",
                "Waiting for a real payment to process during every test run",
                "Ignoring whether the dependency responds at all"
              ],
              "correct": 0,
              "explanation": "Faking a specific database response lets you reliably test how your code handles that exact situation."
            }
          },
          {
            "id": "test-coverage",
            "easy": {
              "question": "What does 'test coverage' measure?",
              "choices": [
                "What percentage of code is actually run by tests",
                "How many total developers work on a project",
                "The physical size of a codebase in megabytes",
                "How fast a program's tests execute"
              ],
              "correct": 0,
              "explanation": "Test coverage tracks how much of the codebase gets exercised when the test suite runs."
            },
            "hard": {
              "question": "Why doesn't high test coverage alone guarantee that code is correct?",
              "choices": [
                "Tests can run a line of code without actually checking its result",
                "High coverage means every possible bug has been eliminated",
                "Coverage only ever applies to code that has zero bugs",
                "100 percent coverage is mathematically impossible to achieve"
              ],
              "correct": 0,
              "explanation": "A test can execute a line of code without actually verifying that it produced the correct result."
            },
            "bonus": {
              "question": "Which situation reflects low test coverage?",
              "choices": [
                "Large parts of the codebase are never run during any test",
                "Every single line of code is exercised by some test",
                "A test suite that runs in under one second",
                "A codebase with extensive written documentation"
              ],
              "correct": 0,
              "explanation": "Low coverage specifically means large portions of the code are never actually exercised by the test suite."
            }
          },
          {
            "id": "regression-testing",
            "easy": {
              "question": "What is the purpose of 'regression testing'?",
              "choices": [
                "Confirming that a change did not break something that used to work",
                "Testing an application for the very first time ever",
                "Measuring how fast a computer's CPU runs",
                "Deleting old, unused tests from a project"
              ],
              "correct": 0,
              "explanation": "Regression testing reruns existing tests to catch anything that a new change may have accidentally broken."
            },
            "hard": {
              "question": "Why might a small bug fix in one file cause a regression somewhere else entirely?",
              "choices": [
                "Different parts of a codebase can depend on each other unexpectedly",
                "Code in different files can never affect one another",
                "Regression testing only applies to the exact file that changed",
                "Bug fixes are guaranteed to never break anything else"
              ],
              "correct": 0,
              "explanation": "Hidden dependencies between different parts of a codebase mean a change in one place can affect another unexpectedly."
            },
            "bonus": {
              "question": "Which situation describes regression testing in action?",
              "choices": [
                "Rerunning the full test suite after fixing an unrelated bug",
                "Writing a brand new feature for the very first time",
                "Deleting a test that used to pass",
                "Manually reading through code with no tests at all"
              ],
              "correct": 0,
              "explanation": "Rerunning the existing suite after an unrelated change is exactly what regression testing is meant to catch problems in."
            }
          },
          {
            "id": "tdd",
            "easy": {
              "question": "What does 'test driven development' generally involve?",
              "choices": [
                "Writing a failing test before writing the code to pass it",
                "Writing all the code first, then deleting every test",
                "Skipping tests entirely to finish a feature faster",
                "Writing tests only after a product has already shipped"
              ],
              "correct": 0,
              "explanation": "Test driven development starts with a failing test, then writes just enough code to make it pass."
            },
            "hard": {
              "question": "Why might a developer write a failing test before writing any implementation code?",
              "choices": [
                "It clarifies exactly what the code needs to do before writing it",
                "Writing a test first always makes the code run slower",
                "Failing tests are required to be left broken forever",
                "Tests written first can never actually pass later"
              ],
              "correct": 0,
              "explanation": "Writing the test first forces a clear definition of the expected behavior before any implementation begins."
            },
            "bonus": {
              "question": "Which sequence matches the basic test driven development cycle?",
              "choices": [
                "Write a failing test, then write code to make it pass",
                "Write code, then delete every test that exists",
                "Ship the feature, then decide whether to test it",
                "Write a passing test, then intentionally break the code"
              ],
              "correct": 0,
              "explanation": "Writing a failing test first, then writing the minimal code to pass it, is the core TDD cycle."
            }
          }
        ]
      },
      {
        "id": "software-concurrency",
        "title": "Concurrency & Parallelism Basics",
        "icon": "\ud83d\udd01",
        "intro": [
          "This lesson covers concurrency, the challenges and tools involved in doing more than one thing at once in a program. By the end, you will understand the difference between threads and processes, what a race condition is, what a lock does, what async and await mean, and what a deadlock is.",
          "A process is an independent running program with its own memory, while a thread is a smaller unit of execution that can share memory with other threads in the same process. Multiple threads can run parts of the same program at once, which is faster but riskier to coordinate.",
          "A race condition happens when two threads access shared data at the same time, and the result depends on unpredictable timing. This can produce a bug that only shows up occasionally, making it especially frustrating to track down.",
          "A lock, also called a mutex, ensures only one thread can access a piece of shared data at a time. This prevents race conditions, though it can also slow things down if too many threads are waiting on the same lock.",
          "Async and await let a program start a slow task, like a network request, and continue with other work while waiting for it to finish. This keeps a program responsive instead of freezing while it waits.",
          "A deadlock happens when two or more threads are each waiting on a lock the other is holding, so neither can ever proceed. Without some way to detect or prevent this, the affected parts of the program simply freeze forever.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "threads-vs-processes",
            "easy": {
              "question": "What is the basic difference between a process and a thread?",
              "choices": [
                "A process has its own memory, threads can share memory",
                "A process and a thread always mean the exact same thing",
                "A thread always has more memory than any process",
                "Processes are not able to run any code at all"
              ],
              "correct": 0,
              "explanation": "A process runs independently with its own memory space, while threads within a process can share that same memory."
            },
            "hard": {
              "question": "Why might a program use multiple threads instead of a single one?",
              "choices": [
                "Different threads can do work at the same time, improving speed",
                "Threads are not able to run any code simultaneously",
                "A single thread always runs faster than multiple threads",
                "Multiple threads always use less memory than just one"
              ],
              "correct": 0,
              "explanation": "Running work across multiple threads can let independent tasks proceed simultaneously, improving overall performance."
            },
            "bonus": {
              "question": "Which of these best describes a process?",
              "choices": [
                "An independently running program with its own memory",
                "A single line of code inside a function",
                "A physical cable connecting two computers",
                "A file saved on a hard drive"
              ],
              "correct": 0,
              "explanation": "A process is a full, independently running instance of a program, with memory that is not shared by default."
            }
          },
          {
            "id": "race-conditions",
            "easy": {
              "question": "What is a 'race condition'?",
              "choices": [
                "A bug caused by unpredictable timing between threads sharing data",
                "A competition between two computers to boot up first",
                "A type of computer virus that spreads quickly",
                "A permanent, guaranteed crash every single time"
              ],
              "correct": 0,
              "explanation": "A race condition arises when the outcome depends on the unpredictable timing of threads accessing shared data."
            },
            "hard": {
              "question": "Why are race conditions often especially hard to debug?",
              "choices": [
                "They may only appear occasionally, depending on timing",
                "Race conditions always happen the exact same way every time",
                "They are guaranteed to crash the program immediately",
                "Race conditions can only occur in single threaded programs"
              ],
              "correct": 0,
              "explanation": "Since the outcome depends on timing, a race condition might only surface occasionally, making it hard to reproduce."
            },
            "bonus": {
              "question": "Which situation describes a race condition?",
              "choices": [
                "Two threads updating the same account balance at the same time",
                "One thread running completely alone with no others active",
                "A single function that never touches shared data",
                "A program that only ever runs one task at a time"
              ],
              "correct": 0,
              "explanation": "Two threads updating the same shared balance simultaneously is a textbook example of a race condition."
            }
          },
          {
            "id": "locks-mutexes",
            "easy": {
              "question": "What does a 'lock', or mutex, do in a program?",
              "choices": [
                "Ensures only one thread accesses shared data at a time",
                "Permanently deletes shared data from memory",
                "Increases how many threads can run at once",
                "Prevents a program from ever running any thread"
              ],
              "correct": 0,
              "explanation": "A lock restricts access so only one thread can use a piece of shared data at any given moment."
            },
            "hard": {
              "question": "Why might using too many locks slow a program down significantly?",
              "choices": [
                "Threads may spend time waiting for a free lock",
                "Locks always make every thread run faster instantly",
                "Locks are only used in programs with a single thread",
                "Using a lock permanently stops a program from running"
              ],
              "correct": 0,
              "explanation": "If many threads compete for the same lock, they spend time waiting instead of doing useful work."
            },
            "bonus": {
              "question": "Which situation shows a lock being used correctly?",
              "choices": [
                "Only one thread updating a shared balance while others wait briefly",
                "Every thread updating shared data at the exact same instant",
                "A program with no shared data using a lock anyway for no reason",
                "Deleting the shared data instead of protecting it with a lock"
              ],
              "correct": 0,
              "explanation": "Letting one thread safely update the shared balance while others briefly wait is exactly what a lock is meant to do."
            }
          },
          {
            "id": "async-await",
            "easy": {
              "question": "What do 'async' and 'await' generally let a program do?",
              "choices": [
                "Continue other work while waiting on a slow task to finish",
                "Permanently pause the entire program with no way to resume",
                "Delete a slow task instead of waiting for it",
                "Force every task to run at the exact same time"
              ],
              "correct": 0,
              "explanation": "Async and await let a program start a slow operation and keep doing other work while it completes in the background."
            },
            "hard": {
              "question": "Why might a web app use async and await when fetching data from a server?",
              "choices": [
                "It keeps the app responsive instead of freezing while waiting",
                "Async and await always make a network request instantly finish",
                "Fetching data synchronously is always faster than doing it asynchronously",
                "Async and await prevent the app from ever fetching any data"
              ],
              "correct": 0,
              "explanation": "Using async and await avoids freezing the interface, since the app can keep responding while the request completes."
            },
            "bonus": {
              "question": "Which situation is a good fit for async and await?",
              "choices": [
                "Loading data from a server without freezing the interface",
                "Adding two small numbers together instantly",
                "Reading a single character from a short string",
                "Displaying a fixed, unchanging line of text"
              ],
              "correct": 0,
              "explanation": "A slow operation like a network request, where freezing the interface would hurt the experience, is exactly where async and await help."
            }
          },
          {
            "id": "deadlocks",
            "easy": {
              "question": "What is a 'deadlock'?",
              "choices": [
                "When two threads each wait on a lock the other holds",
                "A program that runs faster than expected",
                "A type of computer hardware failure",
                "A single thread finishing its work successfully"
              ],
              "correct": 0,
              "explanation": "A deadlock occurs when threads are stuck waiting on each other's locks, with none able to proceed."
            },
            "hard": {
              "question": "Why does a deadlock cause the affected part of a program to freeze permanently?",
              "choices": [
                "Neither thread can proceed without a lock the other is holding",
                "Deadlocks always resolve themselves automatically within a second",
                "A deadlock only affects programs with a single thread",
                "Deadlocks immediately crash the entire operating system"
              ],
              "correct": 0,
              "explanation": "With each thread waiting on the other, neither can ever release its own lock, so both remain stuck indefinitely."
            },
            "bonus": {
              "question": "Which scenario describes a deadlock?",
              "choices": [
                "Thread A waits for lock B while thread B waits for lock A",
                "A single thread finishing its task and exiting normally",
                "Two threads that never touch any shared locks",
                "A thread waiting briefly for a lock, then continuing normally"
              ],
              "correct": 0,
              "explanation": "Two threads each waiting on a lock held by the other is the classic circular condition that defines a deadlock."
            }
          }
        ]
      },
      {
        "id": "software-architecture",
        "title": "Software Architecture Patterns",
        "icon": "\ud83c\udfdb\ufe0f",
        "intro": [
          "This lesson covers common software architecture patterns, the higher level ways developers organize how the pieces of an application fit together. By the end, you will understand the MVC pattern, the difference between microservices and a monolith, what client server architecture is, what a design pattern is, and what separation of concerns means.",
          "The MVC pattern splits an application into a model that holds data, a view that displays it, and a controller that handles user input. Separating these responsibilities makes each piece easier to change without disturbing the others.",
          "A monolith is a single, unified application containing all its functionality, while microservices split that functionality into several smaller, independently run services. Microservices can scale and deploy pieces independently, at the cost of more moving parts to coordinate.",
          "Client server architecture splits an application into a client, which the user interacts with, and a server, which handles requests and data. Nearly every website you visit follows this basic split in some form.",
          "A design pattern is a proven, reusable solution to a common software design problem, rather than a specific piece of code. Learning common patterns helps developers recognize and solve familiar problems more quickly.",
          "Separation of concerns means organizing code so each part handles one specific responsibility, rather than mixing many unrelated jobs together. This makes a codebase easier to understand, test, and change over time.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "mvc-pattern",
            "easy": {
              "question": "What does the 'M' in the MVC pattern stand for?",
              "choices": [
                "Model",
                "Method",
                "Module",
                "Manager"
              ],
              "correct": 0,
              "explanation": "MVC stands for Model, View, and Controller, with the model holding the application's data."
            },
            "hard": {
              "question": "Why does separating an app into model, view, and controller make it easier to maintain?",
              "choices": [
                "Each piece can change independently without disturbing the others",
                "MVC requires every piece of code to be identical",
                "Separating responsibilities always makes an app run slower",
                "MVC means only one single file is ever needed"
              ],
              "correct": 0,
              "explanation": "Keeping data, display, and input handling separate means a change to one rarely forces changes to the others."
            },
            "bonus": {
              "question": "Which responsibility belongs to the 'view' in MVC?",
              "choices": [
                "Displaying information to the user",
                "Storing the application's core data",
                "Handling raw user input events",
                "Connecting the app to the internet"
              ],
              "correct": 0,
              "explanation": "The view is specifically responsible for displaying information, separate from storing data or handling input."
            }
          },
          {
            "id": "microservices-vs-monolith",
            "easy": {
              "question": "What is a 'monolith' in software architecture?",
              "choices": [
                "A single, unified application containing all its functionality",
                "A collection of many tiny, unrelated applications",
                "A type of computer hardware component",
                "A programming language used only for games"
              ],
              "correct": 0,
              "explanation": "A monolith bundles an application's entire functionality together as one single, unified codebase."
            },
            "hard": {
              "question": "Why might a large company choose microservices instead of one big monolith?",
              "choices": [
                "Different services can be scaled and deployed independently",
                "Microservices always require exactly one single server",
                "A monolith is always faster to develop than microservices",
                "Microservices eliminate the need for any coordination at all"
              ],
              "correct": 0,
              "explanation": "Splitting functionality into independent services lets teams scale, deploy, and update each piece on its own schedule."
            },
            "bonus": {
              "question": "Which of these describes a tradeoff of using microservices?",
              "choices": [
                "More independent pieces to coordinate and keep in sync",
                "Microservices always eliminate every possible bug",
                "A monolith always has more moving parts than microservices",
                "Microservices require no communication between services at all"
              ],
              "correct": 0,
              "explanation": "Splitting into many services introduces more pieces that need to communicate and stay coordinated with each other."
            }
          },
          {
            "id": "client-server-architecture",
            "easy": {
              "question": "What are the two main parts of 'client server' architecture?",
              "choices": [
                "The client and the server",
                "The database and the internet",
                "The frontend and the backend cable",
                "The keyboard and the monitor"
              ],
              "correct": 0,
              "explanation": "Client server architecture splits an application between the client, which users interact with, and the server, which handles requests."
            },
            "hard": {
              "question": "Why does a website typically rely on both a client and a server?",
              "choices": [
                "The client displays content while the server provides the data",
                "A website can only ever run entirely on the client",
                "Servers are only used for storing physical hardware",
                "Clients and servers always run on the exact same machine"
              ],
              "correct": 0,
              "explanation": "The client handles what the user sees and interacts with, while the server supplies the data and logic behind it."
            },
            "bonus": {
              "question": "Which of these is an example of the client in client server architecture?",
              "choices": [
                "Your web browser displaying a website's content",
                "The remote computer hosting the website's files",
                "The database storing the website's user accounts",
                "The internet connection between your home and the server"
              ],
              "correct": 0,
              "explanation": "Your browser, which requests and displays the content, is acting as the client in this architecture."
            }
          },
          {
            "id": "design-patterns-intro",
            "easy": {
              "question": "What is a 'design pattern' in software development?",
              "choices": [
                "A proven, reusable solution to a common design problem",
                "A specific piece of code copied exactly from one project",
                "A rule that forbids using more than one file",
                "A type of computer hardware component"
              ],
              "correct": 0,
              "explanation": "A design pattern is a general, reusable approach to a recurring problem, not a specific block of code."
            },
            "hard": {
              "question": "Why might learning common design patterns help a developer work faster?",
              "choices": [
                "They recognize familiar problems and apply a known solution",
                "Design patterns eliminate the need to write any code at all",
                "Every design pattern only applies to a single programming language",
                "Patterns are only useful for people who have never coded before"
              ],
              "correct": 0,
              "explanation": "Recognizing a familiar problem lets a developer reach for a known, proven approach instead of inventing one from scratch."
            },
            "bonus": {
              "question": "Which of these best describes a design pattern?",
              "choices": [
                "A general approach for organizing code to solve a recurring problem",
                "A single exact file that must be copied everywhere",
                "A password required to access a codebase",
                "A rule limiting a project to one single developer"
              ],
              "correct": 0,
              "explanation": "A design pattern is a general, adaptable approach rather than a single fixed file or piece of code."
            }
          },
          {
            "id": "separation-of-concerns",
            "easy": {
              "question": "What does 'separation of concerns' mean in software design?",
              "choices": [
                "Organizing code so each part handles one specific responsibility",
                "Writing every feature into a single giant file",
                "Assigning every task to exactly one single developer",
                "Avoiding the use of more than one function ever"
              ],
              "correct": 0,
              "explanation": "Separation of concerns keeps each part of a codebase focused on one responsibility, rather than mixing many jobs together."
            },
            "hard": {
              "question": "Why might mixing database logic and visual display code in the same function cause problems later?",
              "choices": [
                "Changing one concern risks accidentally breaking the other",
                "Mixing concerns always makes code run measurably faster",
                "Database logic and display code can never be separated at all",
                "Combining concerns removes the need for any testing"
              ],
              "correct": 0,
              "explanation": "When responsibilities are tangled together, a change meant for one concern can unintentionally affect the other."
            },
            "bonus": {
              "question": "Which situation reflects good separation of concerns?",
              "choices": [
                "Keeping data storage logic separate from how it is displayed",
                "Combining every responsibility into one single giant function",
                "Writing an entire application in a single line of code",
                "Assigning unrelated tasks to the exact same variable"
              ],
              "correct": 0,
              "explanation": "Keeping storage logic and display logic in separate, focused parts is a direct example of separation of concerns."
            }
          }
        ]
      },
      {
        "id": "software-memory-management",
        "title": "Memory Management Basics",
        "icon": "\ud83e\udde0",
        "intro": [
          "This lesson covers memory management, the behind the scenes work of tracking and freeing up a program's memory as it runs. By the end, you will understand the difference between the stack and the heap, what garbage collection does, what a memory leak is, what pointers and references are, and what a buffer overflow is.",
          "The stack stores small, short lived values in a strict, orderly way, while the heap stores larger or longer lived data in a more flexible pool of memory. Stack memory is fast and automatically cleaned up, while heap memory needs to be managed more carefully.",
          "Garbage collection automatically frees memory that a program is no longer using, so the developer does not have to track and release it manually. This removes a whole category of memory mistakes, though it adds some overhead while it runs.",
          "A memory leak happens when a program keeps holding onto memory it no longer actually needs. Over time, a leak can slowly use up all the available memory, eventually slowing down or crashing the program.",
          "A pointer or reference stores the location of a value in memory, rather than the value itself. This lets a program refer to and share the same piece of data from multiple places without copying it.",
          "A buffer overflow happens when a program writes more data into a fixed size block of memory than it was meant to hold, spilling into memory it should not touch. This can crash a program or, in serious cases, be exploited as a security vulnerability.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "stack-vs-heap",
            "easy": {
              "question": "What is the basic difference between the stack and the heap?",
              "choices": [
                "The stack is orderly and fast, the heap is flexible and larger",
                "The stack and the heap are simply two names for the same thing",
                "The heap is always smaller than the stack in every program",
                "The stack can only ever store a single value total"
              ],
              "correct": 0,
              "explanation": "The stack manages small, short lived values in strict order, while the heap holds larger or longer lived data more flexibly."
            },
            "hard": {
              "question": "Why is stack memory typically cleaned up automatically, while heap memory needs more careful management?",
              "choices": [
                "Stack values follow a strict, predictable order that is easy to track",
                "Heap memory is never actually used by any real program",
                "The stack requires manual cleanup, while the heap does not",
                "Stack memory can never be freed under any circumstances"
              ],
              "correct": 0,
              "explanation": "The stack's strict, predictable structure makes it straightforward to automatically reclaim memory as functions finish."
            },
            "bonus": {
              "question": "Which of these is typically stored on the stack?",
              "choices": [
                "A small local variable inside a function",
                "A large, long lived object shared across a program",
                "An entire database of user records",
                "A file saved permanently to a hard drive"
              ],
              "correct": 0,
              "explanation": "Small, short lived local variables are the classic example of data that lives on the stack."
            }
          },
          {
            "id": "garbage-collection",
            "easy": {
              "question": "What does 'garbage collection' do in a programming language that supports it?",
              "choices": [
                "Automatically frees memory the program no longer needs",
                "Deletes a program's source code files permanently",
                "Increases how much memory a computer physically has",
                "Prevents a program from ever using any memory"
              ],
              "correct": 0,
              "explanation": "Garbage collection automatically identifies and frees memory that is no longer being used by the program."
            },
            "hard": {
              "question": "Why might a language with garbage collection reduce a whole category of memory bugs?",
              "choices": [
                "Developers do not have to manually track and free memory themselves",
                "Garbage collection guarantees a program can never have any bugs",
                "Manual memory management is always safer than garbage collection",
                "Garbage collection deletes a program's actual working data"
              ],
              "correct": 0,
              "explanation": "Removing the need for manual memory tracking eliminates many mistakes that come from forgetting to free memory."
            },
            "bonus": {
              "question": "Which situation shows garbage collection doing its job?",
              "choices": [
                "Automatically freeing memory from an object no longer referenced",
                "Manually writing code to release every single variable",
                "Permanently deleting a program's entire source code",
                "Increasing a computer's total physical memory capacity"
              ],
              "correct": 0,
              "explanation": "Automatically reclaiming memory from an unreferenced object is precisely what garbage collection is designed to do."
            }
          },
          {
            "id": "memory-leaks",
            "easy": {
              "question": "What is a 'memory leak'?",
              "choices": [
                "A program holding onto memory it no longer actually needs",
                "A physical crack in a computer's memory chip",
                "A type of computer virus that steals passwords",
                "A program that uses no memory at all"
              ],
              "correct": 0,
              "explanation": "A memory leak occurs when a program keeps memory allocated even though it is no longer being used."
            },
            "hard": {
              "question": "Why might a long running program with a memory leak eventually crash?",
              "choices": [
                "It slowly consumes all available memory over time",
                "Memory leaks always fix themselves automatically within seconds",
                "A memory leak instantly deletes the entire operating system",
                "Leaked memory is immediately and safely returned to the system"
              ],
              "correct": 0,
              "explanation": "As a leak accumulates over time, it can eventually exhaust available memory, leading to slowdowns or a crash."
            },
            "bonus": {
              "question": "Which situation describes a memory leak?",
              "choices": [
                "A program repeatedly allocating memory it never releases",
                "A program that properly frees every piece of memory it uses",
                "A computer with more memory than it will ever need",
                "A program that uses a small, fixed amount of memory"
              ],
              "correct": 0,
              "explanation": "Repeatedly allocating memory without ever releasing it is exactly the pattern that defines a memory leak."
            }
          },
          {
            "id": "pointers-references",
            "easy": {
              "question": "What does a pointer or reference generally store?",
              "choices": [
                "The location of a value in memory, not the value itself",
                "A permanent backup of an entire hard drive",
                "The exact color displayed on a monitor",
                "A password required to access a variable"
              ],
              "correct": 0,
              "explanation": "A pointer or reference holds the memory location of a value, letting code access it indirectly."
            },
            "hard": {
              "question": "Why might a program use a reference to share the same data from multiple places?",
              "choices": [
                "It avoids copying the data every time it needs to be shared",
                "References always make a program run measurably slower",
                "Sharing data through a reference deletes the original value",
                "A reference can only ever be used a single time"
              ],
              "correct": 0,
              "explanation": "Using a reference lets multiple parts of a program work with the same underlying data, without duplicating it."
            },
            "bonus": {
              "question": "Which of these best describes what a pointer holds?",
              "choices": [
                "An address pointing to where a value lives in memory",
                "The literal contents of a file on disk",
                "A password protecting a piece of data",
                "The physical size of a computer's hard drive"
              ],
              "correct": 0,
              "explanation": "A pointer specifically holds an address, a location in memory, rather than the value stored there."
            }
          },
          {
            "id": "buffer-overflows",
            "easy": {
              "question": "What is a 'buffer overflow'?",
              "choices": [
                "Writing more data into memory than a fixed block was meant to hold",
                "A computer running out of available storage space",
                "A program that uses no memory at all",
                "A password that is too long to type"
              ],
              "correct": 0,
              "explanation": "A buffer overflow happens when data spills past the boundaries of the fixed size memory block meant to hold it."
            },
            "hard": {
              "question": "Why can a buffer overflow sometimes be exploited as a security vulnerability?",
              "choices": [
                "Overflowing data can overwrite nearby memory in unintended ways",
                "Buffer overflows always immediately and safely stop a program",
                "Overflowing memory has no effect on anything else nearby",
                "Buffer overflows only ever happen inside completely offline programs"
              ],
              "correct": 0,
              "explanation": "Because it can overwrite adjacent memory, a carefully crafted overflow can sometimes alter a program's behavior maliciously."
            },
            "bonus": {
              "question": "Which situation could lead to a buffer overflow?",
              "choices": [
                "Writing more characters than a buffer can hold",
                "Storing a single character in an appropriately sized buffer",
                "Reading a file without writing any data into memory",
                "Leaving a buffer completely empty and unused"
              ],
              "correct": 0,
              "explanation": "Writing more characters than a fixed size buffer can hold is a direct, classic cause of a buffer overflow."
            }
          }
        ]
      },
      {
        "id": "software-licensing-open-source",
        "title": "Software Licensing & Open Source",
        "icon": "\ud83d\udcdc",
        "intro": [
          "This lesson covers software licensing and open source, the rules and culture around sharing and reusing code. By the end, you will understand what open source generally means, the difference between common license types, the difference between copyleft and permissive licenses, the basics of contributing to a project, and what the software supply chain refers to.",
          "Open source software makes its source code publicly available, letting anyone view, use, and often modify it. This openness has powered much of the software the internet runs on today.",
          "Different licenses, like MIT or GPL, set different rules for how software can be used, modified, and redistributed. Choosing a license affects what others are allowed to do with your code afterward.",
          "A copyleft license, like GPL, generally requires that modified versions of the software also stay open source under the same terms. A permissive license, like MIT, allows much more freedom, including using the code in closed source projects.",
          "Contributing to an open source project usually starts with something small, like fixing a typo or a minor bug, following the project's own contribution guidelines. Most projects welcome new contributors who take the time to understand how the project works first.",
          "The software supply chain refers to everything that goes into building a piece of software, including every dependency it relies on. A weakness anywhere in that chain, even in a small dependency, can affect everything built on top of it.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "open-source-basics",
            "easy": {
              "question": "What does it generally mean for software to be 'open source'?",
              "choices": [
                "Its source code is publicly available for anyone to view",
                "It can only ever be used by its original author",
                "It is completely free of any bugs whatsoever",
                "It cannot be modified or changed by anyone"
              ],
              "correct": 0,
              "explanation": "Open source software makes its underlying code publicly visible, and often modifiable, rather than keeping it hidden."
            },
            "hard": {
              "question": "Why has open source software been able to power so much of the modern internet?",
              "choices": [
                "Developers everywhere can inspect, reuse, and build on shared code",
                "Open source code is never allowed to be used by companies",
                "Only a single person is ever allowed to view open source code",
                "Open source software cannot be run on any real server"
              ],
              "correct": 0,
              "explanation": "Wide accessibility lets developers around the world reuse and improve the same shared foundations instead of starting over."
            },
            "bonus": {
              "question": "Which of these is a typical trait of open source software?",
              "choices": [
                "Its source code can be viewed by the public",
                "Its source code is permanently hidden from everyone",
                "It can only run on one specific computer",
                "It requires a special license just to look at it"
              ],
              "correct": 0,
              "explanation": "Publicly viewable source code is the defining characteristic that makes software open source."
            }
          },
          {
            "id": "common-licenses",
            "easy": {
              "question": "What is the general purpose of a software license, like MIT or GPL?",
              "choices": [
                "To set the rules for how the software can be used and shared",
                "To permanently prevent anyone from using the software at all",
                "To guarantee the software will never contain any bugs",
                "To require payment before the source code can be viewed"
              ],
              "correct": 0,
              "explanation": "A license defines the specific terms under which others are allowed to use, modify, and redistribute the software."
            },
            "hard": {
              "question": "Why might a company carefully check a dependency's license before using it in a product?",
              "choices": [
                "Different licenses place different obligations on how the code can be used",
                "Every software license places the exact same requirements on a project",
                "Licenses have no real effect on how software can be used",
                "Checking a license always prevents software from being used at all"
              ],
              "correct": 0,
              "explanation": "Since licenses vary in their requirements, a company needs to confirm a dependency's terms fit how they plan to use it."
            },
            "bonus": {
              "question": "Which of these is an example of a well known software license?",
              "choices": [
                "The MIT License",
                "The HTTP protocol",
                "A firewall configuration file",
                "A network cable specification"
              ],
              "correct": 0,
              "explanation": "The MIT License is one of the most widely used and recognized open source software licenses."
            }
          },
          {
            "id": "copyleft-vs-permissive",
            "easy": {
              "question": "What does a 'copyleft' license, like GPL, generally require?",
              "choices": [
                "Modified versions must also stay open source under similar terms",
                "The software can never be modified by anyone at all",
                "Users must pay a fee before viewing the source code",
                "The software cannot legally be shared with anyone else"
              ],
              "correct": 0,
              "explanation": "Copyleft licenses require that derivative works remain open under similar terms, keeping the software and its modifications open."
            },
            "hard": {
              "question": "Why might a company prefer a permissive license, like MIT, over a copyleft license for a dependency?",
              "choices": [
                "It allows using the code in closed source projects with fewer requirements",
                "Permissive licenses always require releasing your entire product's source code",
                "Copyleft licenses are always more restrictive in every possible way",
                "Permissive licenses forbid using the code in any commercial product"
              ],
              "correct": 0,
              "explanation": "A permissive license typically imposes fewer obligations, making it easier to use inside proprietary, closed source software."
            },
            "bonus": {
              "question": "Which of these best describes a permissive license?",
              "choices": [
                "It allows broad reuse, including inside closed source software",
                "It requires every derivative work to remain open source",
                "It forbids any commercial use of the software whatsoever",
                "It only allows the original author to ever use the code"
              ],
              "correct": 0,
              "explanation": "A permissive license grants broad freedom to reuse the code, even within closed source, proprietary projects."
            }
          },
          {
            "id": "contributing-basics",
            "easy": {
              "question": "What is a common first step for contributing to an open source project?",
              "choices": [
                "Fixing a small typo or minor bug",
                "Immediately rewriting the entire project from scratch",
                "Deleting the project's existing test suite",
                "Changing the project's license without asking"
              ],
              "correct": 0,
              "explanation": "Starting small, like fixing a typo, is a common and welcoming way to begin contributing to a new project."
            },
            "hard": {
              "question": "Why do most open source projects publish contribution guidelines for newcomers?",
              "choices": [
                "It helps new contributors follow the project's expected process",
                "Guidelines are meant to discourage anyone from ever contributing",
                "Contribution guidelines are required by every programming language",
                "Following guidelines guarantees a contribution is automatically merged"
              ],
              "correct": 0,
              "explanation": "Clear guidelines help new contributors understand expectations, making it easier for their contributions to be reviewed and accepted."
            },
            "bonus": {
              "question": "Which of these is a reasonable way to start contributing to an open source project?",
              "choices": [
                "Reading the project's contribution guide, then fixing a small bug",
                "Immediately deleting files you do not personally understand",
                "Changing the project's core license on your own",
                "Ignoring the project's existing coding conventions entirely"
              ],
              "correct": 0,
              "explanation": "Reading the guide first, then tackling a small bug, is a respectful and effective way to start contributing."
            }
          },
          {
            "id": "software-supply-chain",
            "easy": {
              "question": "What does the 'software supply chain' generally refer to?",
              "choices": [
                "Everything that goes into building a piece of software",
                "The physical delivery of a computer to a customer's home",
                "A single developer's own personal coding habits",
                "The paint color used on a computer's case"
              ],
              "correct": 0,
              "explanation": "The software supply chain covers all the components, including every dependency, that go into producing a finished piece of software."
            },
            "hard": {
              "question": "Why can a weakness in a small, indirect dependency affect an entire application?",
              "choices": [
                "That dependency's code still runs as part of the larger application",
                "Small dependencies are never actually included in a finished application",
                "Only the application's own code can ever contain any weakness",
                "Dependencies are completely isolated from the rest of an application"
              ],
              "correct": 0,
              "explanation": "Even an indirect dependency's code executes as part of the whole application, so its weaknesses become the application's weaknesses too."
            },
            "bonus": {
              "question": "Which situation reflects a supply chain risk in software?",
              "choices": [
                "A popular library used by thousands of projects contains a hidden flaw",
                "A developer writes a single, self contained script with no dependencies",
                "A computer is physically disconnected from any network",
                "A file is saved locally with no external dependencies at all"
              ],
              "correct": 0,
              "explanation": "A widely used library with a hidden flaw can affect every project that depends on it, which is exactly the supply chain risk."
            }
          }
        ]
      },
      {
        "id": "software-mobile-cross-platform",
        "title": "Mobile & Cross-Platform Development",
        "icon": "\ud83d\udcf1",
        "intro": [
          "This lesson covers mobile and cross platform development, the choices developers make when building apps for phones and multiple devices. By the end, you will understand the difference between native and cross platform apps, what responsive design means, the basics of app stores, key constraints of mobile versus desktop, and what a progressive web app is.",
          "A native app is built specifically for one platform, like iOS or Android, using that platform's own tools. A cross platform app is built once and can run on multiple platforms, trading some platform specific polish for faster development.",
          "Responsive design means a layout adjusts itself to fit different screen sizes, from a small phone to a large desktop monitor. Without it, a design built for one screen size can look broken or unusable on another.",
          "An app store is a platform, like the App Store or Google Play, where users discover and install apps, and where developers submit their apps for review. Getting an app approved usually means following the store's specific guidelines.",
          "Mobile devices generally have less processing power, less memory, and limited battery life compared to desktop computers. Developers need to design mobile apps carefully within these tighter constraints.",
          "A progressive web app is a website built to behave much like a native app, including working offline and being installable on a device's home screen. It offers some native app benefits without requiring a separate app store submission.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "native-vs-cross-platform",
            "easy": {
              "question": "What is a 'native' app built with?",
              "choices": [
                "A specific platform's own dedicated tools",
                "A single tool that works on every platform equally well",
                "No tools at all, written directly in binary",
                "A tool designed only for desktop computers"
              ],
              "correct": 0,
              "explanation": "A native app is built using the specific tools and languages provided for one particular platform, like iOS or Android."
            },
            "hard": {
              "question": "Why might a small team choose a cross platform framework instead of building two separate native apps?",
              "choices": [
                "It lets them write code once and reach multiple platforms faster",
                "Cross platform apps are always faster than any native app",
                "Native apps cannot run on more than one single device ever",
                "Cross platform frameworks require building the app twice from scratch"
              ],
              "correct": 0,
              "explanation": "Writing one shared codebase for multiple platforms can save significant time compared to maintaining two separate native apps."
            },
            "bonus": {
              "question": "Which of these describes a tradeoff of cross platform development?",
              "choices": [
                "It may not feel quite as polished as a fully native app",
                "Cross platform apps always run faster than native apps",
                "Cross platform code can only ever target a single platform",
                "Native apps are always cheaper to build than cross platform apps"
              ],
              "correct": 0,
              "explanation": "A cross platform app often sacrifices some platform specific polish and performance in exchange for broader reach."
            }
          },
          {
            "id": "responsive-design",
            "easy": {
              "question": "What does 'responsive design' mean for a website or app?",
              "choices": [
                "The layout adjusts itself to fit different screen sizes",
                "The app only works on one single specific device",
                "The design changes color randomly every time it loads",
                "The layout is fixed and identical no matter the screen"
              ],
              "correct": 0,
              "explanation": "Responsive design means the layout adapts automatically to whatever screen size it is being viewed on."
            },
            "hard": {
              "question": "Why might a website built without responsive design look broken on a phone?",
              "choices": [
                "A layout designed only for large screens may not fit a small one",
                "Responsive design has no real connection to screen size at all",
                "Phones are always physically larger than desktop monitors",
                "A non responsive layout automatically adjusts itself anyway"
              ],
              "correct": 0,
              "explanation": "Without responsive adjustments, a layout designed for a large screen can overflow or become unusable on a much smaller one."
            },
            "bonus": {
              "question": "Which of these is an example of responsive design in action?",
              "choices": [
                "A menu that collapses into a compact icon on a small screen",
                "A layout that stays exactly the same pixel size on every device",
                "A website that only loads correctly on one specific phone model",
                "A page that requires zooming in to read on every device"
              ],
              "correct": 0,
              "explanation": "A menu that adapts into a compact form on a small screen is a classic example of responsive design working correctly."
            }
          },
          {
            "id": "app-store-basics",
            "easy": {
              "question": "What is the basic purpose of an app store, like the App Store or Google Play?",
              "choices": [
                "Letting users discover and install apps in one place",
                "Physically manufacturing new smartphones",
                "Providing electricity to charge mobile devices",
                "Writing an app's code automatically for a developer"
              ],
              "correct": 0,
              "explanation": "An app store centralizes app discovery and installation, letting users browse and download apps from one place."
            },
            "hard": {
              "question": "Why must developers typically follow specific guidelines before an app store approves their app?",
              "choices": [
                "It helps ensure apps meet a baseline of quality and safety",
                "Guidelines are meant to make it impossible for any app to be approved",
                "App stores never actually review submitted apps at all",
                "Following guidelines guarantees an app will have zero users"
              ],
              "correct": 0,
              "explanation": "Review guidelines help maintain a baseline of quality and safety across all the apps available in the store."
            },
            "bonus": {
              "question": "Which of these is a typical step before an app appears in an app store?",
              "choices": [
                "The developer submits it for review against the store's guidelines",
                "The app is deleted automatically upon submission",
                "The store immediately publishes any app with no review at all",
                "The developer must personally call every store to publish an app"
              ],
              "correct": 0,
              "explanation": "Submitting an app for review against the store's published guidelines is a standard step before it becomes publicly available."
            }
          },
          {
            "id": "mobile-vs-desktop-constraints",
            "easy": {
              "question": "Which of these is typically a bigger constraint on mobile devices than on desktop computers?",
              "choices": [
                "Battery life on the device",
                "The ability to display text",
                "Whether the device can connect to Wi-Fi",
                "The existence of a screen"
              ],
              "correct": 0,
              "explanation": "Limited battery life is a constraint mobile developers must design around far more carefully than desktop developers typically do."
            },
            "hard": {
              "question": "Why might a mobile app avoid running constant, heavy background processing?",
              "choices": [
                "It can drain the battery and slow down the device quickly",
                "Mobile devices always have unlimited processing power available",
                "Background processing has no effect on battery life at all",
                "Heavy processing always improves a mobile device's battery life"
              ],
              "correct": 0,
              "explanation": "Constant heavy processing consumes significant battery and can noticeably slow down a resource constrained mobile device."
            },
            "bonus": {
              "question": "Which design choice reflects mobile's tighter resource constraints?",
              "choices": [
                "Reducing background activity to conserve battery life",
                "Assuming unlimited memory is always available",
                "Ignoring how much battery an app consumes entirely",
                "Designing exclusively for a large desktop monitor"
              ],
              "correct": 0,
              "explanation": "Actively reducing background activity to conserve battery is a direct response to mobile's tighter resource constraints."
            }
          },
          {
            "id": "progressive-web-apps",
            "easy": {
              "question": "What is a 'progressive web app'?",
              "choices": [
                "A website built to behave much like a native app",
                "A physical device sold only in app stores",
                "A programming language used exclusively for mobile apps",
                "A type of computer virus targeting phones"
              ],
              "correct": 0,
              "explanation": "A progressive web app is a website engineered to offer native app like features, such as offline support and installability."
            },
            "hard": {
              "question": "Why might a company build a progressive web app instead of a fully native app?",
              "choices": [
                "It can offer app like features without a separate app store submission",
                "Progressive web apps are not allowed to work on any mobile device",
                "Native apps can never be installed onto a phone's home screen",
                "Progressive web apps require building two completely separate codebases"
              ],
              "correct": 0,
              "explanation": "A progressive web app can deliver many native app benefits directly through the web, skipping a separate store submission process."
            },
            "bonus": {
              "question": "Which feature is commonly associated with a progressive web app?",
              "choices": [
                "Working offline and being installable on a home screen",
                "Requiring a brand new physical device to run at all",
                "Only working while connected to a wired network",
                "Being available exclusively through a single app store"
              ],
              "correct": 0,
              "explanation": "Offline support and home screen installability are hallmark features that distinguish a progressive web app from an ordinary website."
            }
          }
        ]
      },
      {
        "id": "software-devops-cicd",
        "title": "DevOps & CI/CD Basics",
        "icon": "\ud83d\udd04",
        "intro": [
          "This lesson covers DevOps and CI/CD, the practices that help teams build, test, and release software reliably and often. By the end, you will understand what CI/CD generally means, what a build pipeline is, why automated testing matters in CI, what infrastructure as code is, and why monitoring and logging matter after release.",
          "CI/CD stands for continuous integration and continuous delivery, describing a practice of frequently merging and testing small changes rather than large, infrequent ones. This catches problems earlier and makes releasing new versions far less risky.",
          "A build pipeline is an automated sequence of steps, like compiling code, running tests, and packaging an app, that runs every time new code is submitted. This removes the need to manually repeat those steps by hand.",
          "Automated testing inside a CI pipeline runs the test suite on every change automatically, rather than relying on someone remembering to test manually. This catches regressions immediately, before they reach real users.",
          "Infrastructure as code means defining servers and other infrastructure in configuration files, instead of manually setting them up by hand. This makes infrastructure changes repeatable, reviewable, and easy to recreate if something goes wrong.",
          "Monitoring and logging track how an application behaves after it has been released, capturing errors and performance data in real time. Without them, a team might not notice a serious problem until users start complaining.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-ci-cd",
            "easy": {
              "question": "What does CI/CD generally stand for?",
              "choices": [
                "Continuous integration and continuous delivery",
                "Computer integration and computer development",
                "Code inspection and code deletion",
                "Central identity and central data"
              ],
              "correct": 0,
              "explanation": "CI/CD stands for continuous integration and continuous delivery, describing frequent, automated integration and release practices."
            },
            "hard": {
              "question": "Why might frequently merging small changes be safer than merging one huge change at once?",
              "choices": [
                "Small changes are easier to test and review for problems",
                "Large changes are always guaranteed to be completely safe",
                "Merging frequently always introduces more bugs than merging rarely",
                "Small changes cannot be tested using any automated process"
              ],
              "correct": 0,
              "explanation": "Smaller changes are easier to review, test, and understand, which makes problems easier to catch before they compound."
            },
            "bonus": {
              "question": "Which of these reflects a core idea of CI/CD?",
              "choices": [
                "Integrating and testing changes frequently, in small pieces",
                "Releasing one enormous update just once a year",
                "Skipping testing to release new features faster",
                "Only ever making changes manually with no automation"
              ],
              "correct": 0,
              "explanation": "Frequent, small, well tested changes are exactly the core practice that CI/CD is built around."
            }
          },
          {
            "id": "build-pipelines",
            "easy": {
              "question": "What is a 'build pipeline'?",
              "choices": [
                "An automated sequence of steps like compiling and testing code",
                "A physical pipe carrying water through a data center",
                "A single manual command run only once a year",
                "A type of computer virus that spreads through updates"
              ],
              "correct": 0,
              "explanation": "A build pipeline automates the sequence of steps needed to compile, test, and package code after each change."
            },
            "hard": {
              "question": "Why might a team set up a pipeline to run automatically on every code submission?",
              "choices": [
                "It removes the need to manually repeat the same steps by hand",
                "Pipelines are only useful for projects with a single developer",
                "Automating a pipeline always makes code run slower in production",
                "Manual steps are always more reliable than an automated pipeline"
              ],
              "correct": 0,
              "explanation": "Automating the pipeline ensures the same steps run consistently every time, without relying on someone remembering to do them."
            },
            "bonus": {
              "question": "Which of these is a typical step inside a build pipeline?",
              "choices": [
                "Running the test suite against the newly submitted code",
                "Physically shipping a new computer to a customer",
                "Manually emailing every teammate about the change",
                "Printing the change out on paper for review"
              ],
              "correct": 0,
              "explanation": "Running the test suite automatically against new code is a standard, central step in most build pipelines."
            }
          },
          {
            "id": "automated-testing-in-ci",
            "easy": {
              "question": "What does automated testing inside a CI pipeline generally do?",
              "choices": [
                "Runs the test suite automatically on every new change",
                "Deletes the test suite after every single run",
                "Requires a developer to manually click through every test",
                "Only runs once a year regardless of how often code changes"
              ],
              "correct": 0,
              "explanation": "Automated testing in CI runs the existing test suite automatically each time new code is submitted."
            },
            "hard": {
              "question": "Why does catching a regression in CI matter more than catching it after release?",
              "choices": [
                "It is caught before real users are ever affected by it",
                "Regressions found in CI are always impossible to actually fix",
                "CI testing has no real effect on when problems are found",
                "Catching problems after release is always faster to fix"
              ],
              "correct": 0,
              "explanation": "A regression caught automatically before release never reaches real users, unlike one discovered only after it ships."
            },
            "bonus": {
              "question": "Which situation shows the value of automated testing in CI?",
              "choices": [
                "A broken change is caught by the pipeline before it merges",
                "A broken change ships and is discovered by users days later",
                "Tests are skipped entirely to save a small amount of time",
                "A developer manually retests everything by hand every single time"
              ],
              "correct": 0,
              "explanation": "Catching the broken change automatically before it merges is exactly the value automated CI testing provides."
            }
          },
          {
            "id": "infrastructure-as-code",
            "easy": {
              "question": "What does 'infrastructure as code' generally mean?",
              "choices": [
                "Defining servers and infrastructure in configuration files",
                "Writing an application's entire user interface by hand",
                "Physically wiring servers together with no documentation",
                "Storing infrastructure details only in someone's memory"
              ],
              "correct": 0,
              "explanation": "Infrastructure as code captures server and infrastructure setup in version controlled configuration files, rather than manual steps."
            },
            "hard": {
              "question": "Why might defining infrastructure in code make it easier to recreate if a server fails?",
              "choices": [
                "The configuration file can be reapplied to set everything up again",
                "Manually reconfiguring a server is always faster than using code",
                "Infrastructure as code prevents any server from ever failing",
                "Configuration files can never be reused more than one time"
              ],
              "correct": 0,
              "explanation": "A configuration file can simply be rerun to recreate the exact same infrastructure setup on a new server."
            },
            "bonus": {
              "question": "Which of these reflects an infrastructure as code approach?",
              "choices": [
                "A configuration file describing exactly how a server should be set up",
                "Manually clicking through settings with no record of the changes",
                "Verbally telling a coworker how a server was configured",
                "Configuring a server once and never documenting it anywhere"
              ],
              "correct": 0,
              "explanation": "A configuration file that fully describes a server's setup is precisely what infrastructure as code is meant to capture."
            }
          },
          {
            "id": "monitoring-logging",
            "easy": {
              "question": "What do monitoring and logging generally track after an app is released?",
              "choices": [
                "How the application behaves, including errors and performance",
                "The physical location of every user's computer",
                "The exact color scheme used in the app's design",
                "The number of employees who work at the company"
              ],
              "correct": 0,
              "explanation": "Monitoring and logging capture real time data about errors, performance, and behavior once an app is running in production."
            },
            "hard": {
              "question": "Why might a team rely on monitoring instead of waiting for users to report problems?",
              "choices": [
                "It can catch and reveal issues before many users are affected",
                "Monitoring makes it impossible for any problem to ever occur",
                "Users always report every problem immediately and reliably",
                "Monitoring has no real effect on how quickly issues are found"
              ],
              "correct": 0,
              "explanation": "Proactive monitoring can surface a problem quickly, often before it affects enough users to generate reports."
            },
            "bonus": {
              "question": "Which situation shows the value of monitoring and logging?",
              "choices": [
                "A spike in errors is detected and investigated within minutes",
                "A serious bug goes unnoticed for months with no visibility",
                "A team relies entirely on guessing when something might be wrong",
                "No data is collected about how the app behaves after release"
              ],
              "correct": 0,
              "explanation": "Detecting and investigating an error spike quickly is exactly the value that monitoring and logging are meant to provide."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "hardware",
    "title": "Hardware",
    "subtitle": "Electronics & embedded systems",
    "icon": "\ud83d\udd27",
    "lessons": [
      {
        "id": "hardware-basics",
        "title": "Computer Hardware Basics",
        "icon": "\ud83d\udda5\ufe0f",
        "intro": [
          "This lesson covers the basics of computer hardware, the physical parts that make a computer run. By the end, you will understand what the CPU does, the difference between RAM and storage, the difference between input and output devices, and what the motherboard is for.",
          "The CPU, or central processing unit, is often called the brain of the computer. It carries out instructions and performs calculations for every program you run, so a faster CPU generally means your computer can finish tasks more quickly, since it is executing more instructions every second.",
          "RAM is fast, temporary memory the computer uses while it is running. A storage drive keeps data permanently, even after the computer is turned off. This is why closing unused apps can sometimes make your computer feel faster. Doing so frees up RAM, which is a limited resource shared by everything currently running.",
          "Input devices send information into the computer, like a keyboard or a mouse. Output devices send information out to you, like a monitor or a speaker. Some devices, like a touchscreen, actually do both at once, accepting your touch as input while displaying the screen as output.",
          "The motherboard is the main circuit board inside a computer. Every other component, including the CPU, RAM, and storage, plugs into it, which is what lets all of them communicate with each other. Without the motherboard, a CPU on its own has no way to reach memory or storage, so nothing would actually work.",
          "With those four ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "cpu",
            "easy": {
              "question": "What does the CPU do?",
              "choices": [
                "It stores files on disk permanently",
                "It displays images on the screen",
                "It connects the computer to Wi-Fi",
                "It executes instructions and performs calculations"
              ],
              "correct": 3,
              "explanation": "The CPU (central processing unit) is what actually carries out instructions from your programs."
            },
            "hard": {
              "question": "Why does a faster CPU generally make a computer feel more responsive?",
              "choices": [
                "It increases the internet connection speed",
                "It adds more storage space automatically",
                "It executes more instructions every second",
                "It makes the screen display brighter colors"
              ],
              "correct": 2,
              "explanation": "Speed here means instructions processed per second. More of that means less waiting for you."
            },
            "bonus": {
              "question": "Which best describes the CPU?",
              "choices": [
                "The cable that charges the battery",
                "The component that displays images on screen",
                "The component that stores files long term",
                "The component that executes instructions and runs calculations"
              ],
              "correct": 3,
              "explanation": "Storage, display, and power are all separate components. The CPU's job is processing."
            }
          },
          {
            "id": "ram-vs-storage",
            "easy": {
              "question": "What is the difference between RAM and a storage drive?",
              "choices": [
                "Storage is temporary, while RAM keeps data forever",
                "They are two names for the exact same part",
                "RAM is fast, temporary memory, unlike permanent storage",
                "Storage drives are always faster than RAM"
              ],
              "correct": 2,
              "explanation": "RAM is temporary working memory. Storage, like an SSD, is where data survives a shutdown."
            },
            "hard": {
              "question": "Why does closing unused apps sometimes make a computer feel faster?",
              "choices": [
                "It disconnects the computer from the internet",
                "It frees up RAM, a limited resource",
                "It increases the CPU's clock speed",
                "It permanently deletes files you no longer need"
              ],
              "correct": 1,
              "explanation": "Every open app claims some RAM. Closing ones you do not need frees that memory for what you are doing."
            },
            "bonus": {
              "question": "Which of these disappears when you shut down your computer normally?",
              "choices": [
                "Your saved desktop wallpaper setting",
                "Files saved on the hard drive",
                "Data currently held in RAM",
                "Your installed applications"
              ],
              "correct": 2,
              "explanation": "RAM needs constant power to hold data. That is exactly why it is called volatile memory."
            }
          },
          {
            "id": "input-output",
            "easy": {
              "question": "Which of these is an input device?",
              "choices": [
                "Printer",
                "Monitor",
                "Speaker",
                "Keyboard"
              ],
              "correct": 3,
              "explanation": "A keyboard sends information into the computer. The others primarily send information out."
            },
            "hard": {
              "question": "A touchscreen is unusual among devices because it is both:",
              "choices": [
                "A storage and a power device",
                "An input and an output device",
                "Neither an input nor an output device",
                "A specific type of CPU"
              ],
              "correct": 1,
              "explanation": "It displays output, the screen, and accepts input, touch, at the same time. Most devices only do one."
            },
            "bonus": {
              "question": "Which of these is purely an output device?",
              "choices": [
                "Mouse",
                "Microphone",
                "Keyboard",
                "Monitor"
              ],
              "correct": 3,
              "explanation": "A monitor only displays information to you. It does not send information into the computer."
            }
          },
          {
            "id": "motherboard",
            "easy": {
              "question": "What does the motherboard do?",
              "choices": [
                "It stores all your saved passwords",
                "It is the plastic case around it",
                "It connects all the other components",
                "It generates the computer's Wi-Fi signal"
              ],
              "correct": 2,
              "explanation": "Every component plugs into the motherboard, which wires them all together."
            },
            "hard": {
              "question": "Why can you not simply plug a CPU into a power outlet and have a working computer?",
              "choices": [
                "Power outlets are incompatible with every computer part",
                "The CPU is actually the entire computer by itself",
                "CPUs do not require any other components at all",
                "It needs the motherboard to connect to other parts"
              ],
              "correct": 3,
              "explanation": "A CPU alone cannot do anything useful. It needs the motherboard's connections to talk to memory and storage."
            },
            "bonus": {
              "question": "Which best describes the motherboard's job?",
              "choices": [
                "Cooling down the whole computer",
                "Backing up files to the internet",
                "Connecting all the hardware components together",
                "Displaying images on the screen"
              ],
              "correct": 2,
              "explanation": "Its whole purpose is being the shared connection point for every other piece of hardware."
            }
          }
        ]
      },
      {
        "id": "hardware-electronics-basics",
        "title": "Electronics Basics",
        "icon": "\u26a1",
        "intro": [
          "This lesson introduces the basics of electronics, the foundation underneath embedded systems and circuit design. By the end, you will understand what voltage, current, and resistance are, what a circuit is, what a resistor does, what a capacitor does, and how an LED works.",
          "Voltage is the electrical pressure that pushes current through a circuit, while current describes how much electric charge is actually flowing. Resistance opposes that flow, so for a fixed voltage, more resistance results in less current, a relationship known as Ohm's law.",
          "A circuit is a closed path that allows electric current to flow from a power source, through components, and back again. If that loop is broken anywhere, current has no complete path to return to the source, so it stops flowing entirely.",
          "A resistor limits the amount of current flowing through part of a circuit, similar to a narrow section of pipe slowing down water. Circuits often place a resistor in front of an LED specifically to prevent too much current from damaging it.",
          "A capacitor temporarily stores and releases electrical energy, similar to a small bucket that quickly fills and empties with charge. Circuits sometimes use a capacitor near a power source to smooth out small fluctuations and keep the supply more stable.",
          "An LED, or light emitting diode, emits light when current flows through it in the correct direction. As a type of diode, it is built to allow current to flow only one way, which is part of how it produces light.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "voltage-current-resistance",
            "easy": {
              "question": "What is voltage, in simple terms?",
              "choices": [
                "The electrical pressure that pushes current through a circuit",
                "The physical weight of a component",
                "The color of a wire",
                "A type of computer software"
              ],
              "correct": 0,
              "explanation": "Voltage is the electrical pressure, or potential difference, that pushes current to flow through a circuit."
            },
            "hard": {
              "question": "How are voltage, current, and resistance related in a simple circuit?",
              "choices": [
                "Higher resistance reduces current for the same voltage",
                "Resistance always increases the current in a circuit",
                "Voltage and current are two names for the same thing",
                "Resistance has no effect on current at all"
              ],
              "correct": 0,
              "explanation": "This relationship, described by Ohm's law, means that for a fixed voltage, more resistance results in less current flow."
            },
            "bonus": {
              "question": "Which of these best describes electrical current?",
              "choices": [
                "The flow of electric charge through a circuit",
                "The physical size of a battery",
                "The brand of a power supply",
                "The color of an LED"
              ],
              "correct": 0,
              "explanation": "Current describes how much electric charge is actually flowing through the circuit each second."
            }
          },
          {
            "id": "circuits",
            "easy": {
              "question": "What is an electrical circuit?",
              "choices": [
                "A closed path that allows electric current to flow",
                "A specific type of computer chip",
                "A single wire with nothing connected to it",
                "A type of software program"
              ],
              "correct": 0,
              "explanation": "A circuit is a complete, closed loop that lets current flow from a power source, through components, and back."
            },
            "hard": {
              "question": "Why does a circuit need to be a closed loop for current to flow?",
              "choices": [
                "Current needs a complete path back to the power source",
                "Open loops always produce more electricity",
                "Closed loops are only needed for computers, not electronics",
                "Current can flow through any broken connection"
              ],
              "correct": 0,
              "explanation": "If the loop is broken anywhere, current has no complete path to return to the source, so it stops flowing."
            },
            "bonus": {
              "question": "Which of these would break a simple circuit and stop the current?",
              "choices": [
                "A wire disconnected from the battery",
                "Adding a second battery in the same direction",
                "Making the wire shorter",
                "Using a larger battery"
              ],
              "correct": 0,
              "explanation": "A disconnected wire breaks the closed loop the current needs to keep flowing."
            }
          },
          {
            "id": "resistors",
            "easy": {
              "question": "What does a resistor do in a circuit?",
              "choices": [
                "It limits the amount of current that flows",
                "It stores a picture permanently",
                "It generates Wi-Fi signals",
                "It converts electricity into sound"
              ],
              "correct": 0,
              "explanation": "A resistor adds resistance to a circuit, reducing the current that flows through that part of it."
            },
            "hard": {
              "question": "Why might a circuit use a resistor in front of an LED?",
              "choices": [
                "To prevent too much current from damaging the LED",
                "To make the LED change color randomly",
                "Resistors are required to turn on any circuit",
                "To disconnect the LED completely"
              ],
              "correct": 0,
              "explanation": "LEDs can be damaged by too much current, so a resistor limits the flow to a safe level."
            },
            "bonus": {
              "question": "Which everyday comparison best describes what a resistor does?",
              "choices": [
                "A narrow pipe that slows down water flow",
                "A light switch that turns power on and off",
                "A battery that stores electrical energy",
                "A screen that displays an image"
              ],
              "correct": 0,
              "explanation": "Like a narrow pipe slowing water, a resistor slows the flow of electric current through a circuit."
            }
          },
          {
            "id": "capacitors",
            "easy": {
              "question": "What does a capacitor do, in simple terms?",
              "choices": [
                "It temporarily stores and releases electrical energy",
                "It permanently deletes stored data",
                "It converts electricity into Wi-Fi signals",
                "It measures the temperature of a room"
              ],
              "correct": 0,
              "explanation": "A capacitor stores electrical energy briefly and can release it quickly when needed."
            },
            "hard": {
              "question": "Why might a circuit include a capacitor near a power source?",
              "choices": [
                "To smooth out small fluctuations in the power supply",
                "To permanently increase the voltage forever",
                "Capacitors are required to turn any device off",
                "To convert direct current into sound waves"
              ],
              "correct": 0,
              "explanation": "Capacitors can absorb small spikes and dips, helping keep the power supplied to a circuit more stable."
            },
            "bonus": {
              "question": "Which comparison best describes a capacitor's basic role?",
              "choices": [
                "A small bucket that quickly fills and empties with charge",
                "A permanent storage drive for files",
                "A physical switch you flip by hand",
                "A cable that connects two computers"
              ],
              "correct": 0,
              "explanation": "Like a small bucket, a capacitor fills with charge and can release it quickly, unlike long term storage."
            }
          },
          {
            "id": "leds",
            "easy": {
              "question": "What does an LED do?",
              "choices": [
                "It emits light when current flows through it",
                "It stores data permanently like a hard drive",
                "It measures the temperature of a circuit",
                "It boosts a Wi-Fi signal"
              ],
              "correct": 0,
              "explanation": "LED stands for light emitting diode. It produces light when current passes through it in the correct direction."
            },
            "hard": {
              "question": "Why does an LED typically only allow current to flow in one direction?",
              "choices": [
                "Diodes like it are built to be one directional",
                "LEDs are designed to block all current at all times",
                "It only works when connected to a computer",
                "Direction has no effect on how an LED works"
              ],
              "correct": 0,
              "explanation": "As a type of diode, an LED is built to let current flow one way, which is part of how it produces light."
            },
            "bonus": {
              "question": "Which situation describes a properly working LED circuit?",
              "choices": [
                "Current flows through it correctly and it lights up",
                "The LED lights up even with no power connected",
                "The LED stores files instead of producing light",
                "The LED converts light directly into sound"
              ],
              "correct": 0,
              "explanation": "A working LED circuit simply means current is flowing through it correctly, causing it to emit light."
            }
          }
        ]
      },
      {
        "id": "hardware-digital-logic",
        "title": "Digital Logic Basics",
        "icon": "\ud83d\udd22",
        "intro": [
          "This lesson covers digital logic, the layer between raw electronics and the software that runs on top of it. By the end, you will understand what binary is, what a logic gate does, what a transistor is, the difference between analog and digital signals, and what a clock signal does inside a chip.",
          "Binary is a number system that uses only 0s and 1s. Computers use it because electronic circuits can easily and reliably represent two clear states, like a switch being on or off, rather than ten different digit levels.",
          "A logic gate is a basic component that outputs true or false based on its inputs, following a simple rule. An AND gate, for example, only outputs true when every one of its inputs is true, similar to a door that only opens if both keys are turned at once.",
          "A transistor acts as a tiny electronic switch, letting a small signal control whether a larger current flows. Billions of transistors combined together form the logic gates and circuits that make up a modern computer chip.",
          "An analog signal varies smoothly and continuously, like the volume of a live sound wave, while a digital signal is represented using discrete steps, like 0 and 1. Since computers store and process information digitally, an analog signal often needs to be converted first.",
          "A clock signal is a repeating pulse that times and synchronizes a chip's operations, similar to a steady drumbeat keeping musicians in time. A higher clock speed means more of these synchronized operations happen every second.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "binary",
            "easy": {
              "question": "What is binary, in the context of computers?",
              "choices": [
                "A number system using only 0s and 1s",
                "A harmful type of computer virus",
                "A general programming language",
                "A brand of computer hardware"
              ],
              "correct": 0,
              "explanation": "Binary represents all data using just two digits, 0 and 1, which map naturally to electronic on and off states."
            },
            "hard": {
              "question": "Why do computers use binary instead of the normal ten digit number system?",
              "choices": [
                "Circuits can easily represent two clear states",
                "Binary is required by international law for all computers",
                "Ten digit numbers cannot be stored electronically at all",
                "Binary makes computers much physically smaller"
              ],
              "correct": 0,
              "explanation": "Two clear states, like a switch being on or off, are simple and reliable for electronic circuits to represent."
            },
            "bonus": {
              "question": "Which of these is an example of a binary value?",
              "choices": [
                "1011",
                "Hello",
                "3.14",
                "A B C"
              ],
              "correct": 0,
              "explanation": "1011 uses only the digits 0 and 1, which is exactly what makes it a binary number."
            }
          },
          {
            "id": "logic-gates",
            "easy": {
              "question": "What is a logic gate?",
              "choices": [
                "A component that outputs true or false",
                "A physical door on a computer case",
                "A harmful type of computer virus",
                "A specific brand of memory chip"
              ],
              "correct": 0,
              "explanation": "A logic gate takes one or more true or false inputs and produces a true or false output based on a rule."
            },
            "hard": {
              "question": "What does an AND gate output when both of its inputs are true?",
              "choices": [
                "It outputs true",
                "It outputs false",
                "It outputs nothing at all",
                "It depends entirely on the wire's color"
              ],
              "correct": 0,
              "explanation": "An AND gate only outputs true when every one of its inputs is true, which is the defining rule of that gate."
            },
            "bonus": {
              "question": "Which everyday idea is closest to how an AND gate behaves?",
              "choices": [
                "A door that only opens if both keys are turned at once",
                "A door that opens if either key is turned",
                "A door that is always open no matter what",
                "A door that is always locked no matter what"
              ],
              "correct": 0,
              "explanation": "Requiring both keys at once mirrors an AND gate, which only outputs true when every input is true."
            }
          },
          {
            "id": "transistors",
            "easy": {
              "question": "What is a transistor's basic role in electronics?",
              "choices": [
                "It acts as a tiny electronic switch",
                "It stores files permanently like a hard drive",
                "It displays images on a screen",
                "It generates sound waves"
              ],
              "correct": 0,
              "explanation": "A transistor acts as an electronic switch, letting a small signal control whether a larger current flows."
            },
            "hard": {
              "question": "Why are transistors considered the building blocks of modern computer chips?",
              "choices": [
                "Billions of them can be combined to form logic gates and circuits",
                "A single transistor can perform every computer task alone",
                "Transistors are only used in old, outdated computers",
                "Transistors replace the need for any electricity at all"
              ],
              "correct": 0,
              "explanation": "Combining huge numbers of tiny transistors makes the logic gates and circuits that a modern chip is built from."
            },
            "bonus": {
              "question": "Which comparison best matches what a transistor does?",
              "choices": [
                "A tiny electronic light switch",
                "A permanent storage drive",
                "A physical keyboard key",
                "A computer monitor"
              ],
              "correct": 0,
              "explanation": "Like a light switch, a transistor controls whether current flows, just at an extremely small, electronic scale."
            }
          },
          {
            "id": "analog-vs-digital",
            "easy": {
              "question": "What is the difference between an analog and a digital signal?",
              "choices": [
                "Analog varies smoothly, digital uses discrete steps",
                "They are two names for the same signal",
                "Digital signals can only represent sound",
                "Analog signals are always faster than digital ones"
              ],
              "correct": 0,
              "explanation": "An analog signal changes smoothly and continuously, while a digital signal is represented in distinct steps."
            },
            "hard": {
              "question": "Why might a microphone's analog signal need to be converted to digital for a computer to process it?",
              "choices": [
                "Computers store and process information using discrete digital values",
                "Computers cannot process any kind of sound at all",
                "Analog signals are illegal to use in electronics",
                "Digital signals cannot be stored on any computer"
              ],
              "correct": 0,
              "explanation": "Since computers work with discrete digital values, a smoothly varying analog signal needs to be converted first."
            },
            "bonus": {
              "question": "Which of these is an example of an analog signal in the real world?",
              "choices": [
                "The smoothly changing volume of a live sound wave",
                "A file saved on a hard drive",
                "A binary number like 1010",
                "A digital photo stored as pixels"
              ],
              "correct": 0,
              "explanation": "Sound waves vary smoothly and continuously in the real world, which is the definition of an analog signal."
            }
          },
          {
            "id": "clock-signals",
            "easy": {
              "question": "What is a 'clock signal' inside a computer chip?",
              "choices": [
                "A repeating pulse that synchronizes the chip's operations",
                "A small physical clock showing the time of day",
                "A harmful type of computer virus",
                "A cable that connects to the internet"
              ],
              "correct": 0,
              "explanation": "A clock signal is a steady, repeating pulse that keeps all the parts of a chip working in sync with each other."
            },
            "hard": {
              "question": "What does it generally mean when a CPU is described as running at a higher clock speed?",
              "choices": [
                "It completes more of these timed operations every second",
                "It physically weighs more than a slower CPU",
                "It uses less electricity than any slower CPU",
                "It can only run older software"
              ],
              "correct": 0,
              "explanation": "A higher clock speed means more of these synchronized pulses, and generally more operations, happen each second."
            },
            "bonus": {
              "question": "Which comparison best matches the role of a clock signal?",
              "choices": [
                "A steady drumbeat that keeps everyone playing in time",
                "A single note played once and never repeated",
                "A random, unpredictable sound with no pattern",
                "Silence with no signal at all"
              ],
              "correct": 0,
              "explanation": "Like a steady drumbeat keeping musicians synchronized, a clock signal keeps a chip's components working in time."
            }
          }
        ]
      },
      {
        "id": "hardware-embedded-systems",
        "title": "Microcontrollers & Embedded Systems",
        "icon": "\ud83d\udd0c",
        "intro": [
          "This lesson covers microcontrollers and embedded systems, the small dedicated computers found inside everyday devices. By the end, you will understand what an embedded system is, what a microcontroller is, what GPIO pins are for, the difference between a sensor and an actuator, and what firmware is.",
          "An embedded system is a small computer built into a device to perform a specific task, like the controller inside a microwave oven or a washing machine. Unlike a laptop, which runs many different general purpose programs, an embedded system is built to reliably do one job well.",
          "A microcontroller is a small chip that combines a processor, memory, and input and output circuitry on one board. Microcontrollers are commonly used in embedded systems because they are small, low power, and well suited to one dedicated task, like a small robot that follows a line on the floor.",
          "GPIO stands for general purpose input output, the pins a microcontroller uses to send or receive electrical signals to physical components. Turning an LED on and off from your code is a classic example of using a GPIO pin.",
          "A sensor reads information from the world, like temperature or light, while an actuator acts on the world, like moving a motor. A smart thermostat needs both, a sensor to read the current temperature and an actuator to control the heating.",
          "Firmware is software built into a device's hardware to control its behavior. Companies sometimes release firmware updates for smart devices to fix bugs or add new features to the software running on them.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-embedded",
            "easy": {
              "question": "What is an 'embedded system'?",
              "choices": [
                "A small computer built into a device",
                "A general purpose laptop used for many different tasks",
                "A harmful type of computer virus",
                "A specific brand of desktop monitor"
              ],
              "correct": 0,
              "explanation": "An embedded system is a small, dedicated computer built into a device, like a microwave or a car, to run a specific job."
            },
            "hard": {
              "question": "How does an embedded system in a washing machine typically differ from a laptop?",
              "choices": [
                "It runs a small, fixed set of tasks",
                "It has no electronics inside it at all",
                "It runs every application a laptop can run",
                "It requires absolutely no electricity to function"
              ],
              "correct": 0,
              "explanation": "An embedded system is built to reliably do one job well, unlike a laptop, which runs many different general purpose programs."
            },
            "bonus": {
              "question": "Which of these is a good example of an embedded system?",
              "choices": [
                "The controller inside a microwave oven",
                "A general purpose gaming laptop",
                "A desktop computer with many installed apps",
                "A web browser tab"
              ],
              "correct": 0,
              "explanation": "A microwave's controller is a small, dedicated computer built for one specific task, which is exactly what an embedded system is."
            }
          },
          {
            "id": "microcontrollers",
            "easy": {
              "question": "What is a microcontroller?",
              "choices": [
                "A small chip combining processor, memory, and I/O",
                "A specific type of computer monitor",
                "A specific brand of laptop computer",
                "A cable used to charge a phone"
              ],
              "correct": 0,
              "explanation": "A microcontroller packs a processor, memory, and input and output circuitry onto a single small chip."
            },
            "hard": {
              "question": "Why are microcontrollers commonly used in embedded systems instead of full computer processors?",
              "choices": [
                "They are small, low power, and task focused",
                "They are always faster than any computer processor",
                "Microcontrollers can run every single desktop application",
                "They require no electricity to operate at all"
              ],
              "correct": 0,
              "explanation": "Microcontrollers are compact and power efficient, which fits well with a device that only needs to do one dedicated job."
            },
            "bonus": {
              "question": "Which project is a typical use of a microcontroller, like an Arduino?",
              "choices": [
                "Building a small robot that follows a line",
                "Editing a large video file quickly",
                "Running a web browser with many tabs open",
                "Storing an entire company's financial records safely"
              ],
              "correct": 0,
              "explanation": "A small, dedicated task like a line following robot is a classic microcontroller project."
            }
          },
          {
            "id": "gpio",
            "easy": {
              "question": "What does GPIO stand for on a microcontroller?",
              "choices": [
                "General purpose input output",
                "Global processor input operation",
                "Graphics processing input output",
                "General power input override"
              ],
              "correct": 0,
              "explanation": "GPIO pins are general purpose input output pins that a microcontroller can use to read sensors or control other components."
            },
            "hard": {
              "question": "Why are GPIO pins important for connecting a microcontroller to a real world device, like an LED or a button?",
              "choices": [
                "They let the microcontroller signal physical components",
                "GPIO pins are only for charging the battery",
                "They permanently store a program's code",
                "They connect the microcontroller only to the internet"
              ],
              "correct": 0,
              "explanation": "GPIO pins are the physical connection points that let a microcontroller interact with real world electronics."
            },
            "bonus": {
              "question": "Which task would you use a GPIO pin for?",
              "choices": [
                "Turning an LED on and off",
                "Increasing your Wi-Fi router's signal strength",
                "Formatting a computer's hard drive",
                "Installing a new operating system"
              ],
              "correct": 0,
              "explanation": "Turning an LED on and off is a classic example of using a GPIO pin as an output."
            }
          },
          {
            "id": "sensors-actuators",
            "easy": {
              "question": "What is the difference between a sensor and an actuator?",
              "choices": [
                "A sensor reads the world, an actuator acts",
                "They are two names for the same component",
                "An actuator only reads temperature, and nothing else",
                "A sensor can only be used with a laptop"
              ],
              "correct": 0,
              "explanation": "A sensor takes in information, like temperature or light, while an actuator produces a physical action, like moving a motor."
            },
            "hard": {
              "question": "In a smart thermostat, why might the system need both a sensor and an actuator?",
              "choices": [
                "The sensor reads the temperature, and the actuator controls the heating",
                "Sensors and actuators do the exact same job in every device",
                "Only an actuator is ever needed for a thermostat to work",
                "Neither part is actually necessary for a thermostat"
              ],
              "correct": 0,
              "explanation": "The sensor measures the current temperature, and the actuator, like a heating relay, acts on that information."
            },
            "bonus": {
              "question": "Which of these is an example of an actuator, not a sensor?",
              "choices": [
                "A small motor that opens a vent",
                "A thermometer reading room temperature",
                "A microphone picking up sound",
                "A light sensor detecting brightness"
              ],
              "correct": 0,
              "explanation": "A motor that physically opens a vent is acting on the world, which makes it an actuator rather than a sensor."
            }
          },
          {
            "id": "firmware",
            "easy": {
              "question": "What is firmware?",
              "choices": [
                "Software built into a device's hardware to control it",
                "A physical component inside a computer",
                "A harmful type of computer virus",
                "A specific brand of microcontroller"
              ],
              "correct": 0,
              "explanation": "Firmware is software written specifically to run on a device's hardware and control its basic behavior."
            },
            "hard": {
              "question": "Why might a company release a firmware update for a smart device, like a thermostat?",
              "choices": [
                "To fix bugs or add new software features",
                "Firmware updates always replace the device's physical hardware",
                "Updates are required just to turn the device on",
                "Firmware cannot be changed once a device is manufactured"
              ],
              "correct": 0,
              "explanation": "A firmware update changes the software controlling the device, which can fix bugs or add new capabilities."
            },
            "bonus": {
              "question": "Which of these best describes firmware?",
              "choices": [
                "The low level software controlling a smart thermostat",
                "A physical circuit board with no software on it",
                "A general purpose app you install from a store",
                "A cable connecting two devices"
              ],
              "correct": 0,
              "explanation": "Firmware is specifically the low level software embedded in a device's hardware, controlling how it behaves."
            }
          }
        ]
      },
      {
        "id": "hardware-sensors-signals",
        "title": "Sensors & Signals",
        "icon": "\ud83d\udce1",
        "intro": [
          "This lesson covers how embedded systems read the real world through sensors and signals. By the end, you will understand the difference between analog and digital sensors, what an ADC does, what PWM is used for, some common sensor types, and what signal noise means.",
          "An analog sensor outputs a smoothly varying signal, while a digital sensor outputs discrete values, like a button that is either pressed or not pressed. This distinction matters because a microcontroller processes discrete digital values, not continuously varying ones.",
          "An ADC, or analog to digital converter, converts a smoothly varying analog signal into digital values a computer can use. A microcontroller reading an analog microphone or light sensor needs an ADC to bridge that gap.",
          "PWM, or pulse width modulation, lets a microcontroller simulate a varying power level by rapidly switching a signal on and off. Adjusting how much of the time the signal is on versus off is commonly used to control something like a motor's speed or an LED's brightness.",
          "Embedded projects commonly use sensors like temperature, light, and humidity sensors, each measuring a different real world condition. A weather station project might combine several sensor types together to build a fuller picture of the conditions around it.",
          "Signal noise refers to unwanted, random variations that can distort a sensor's real reading. Engineers often average several readings together, since random noise tends to cancel out, giving a more stable and reliable result.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "analog-sensors-digital-sensors",
            "easy": {
              "question": "What is the difference between an analog sensor and a digital sensor?",
              "choices": [
                "Analog varies smoothly, digital uses discrete values",
                "They are two names for the same sensor",
                "A digital sensor can only measure sound",
                "An analog sensor can only be used underwater"
              ],
              "correct": 0,
              "explanation": "An analog sensor's output varies smoothly across a range, while a digital sensor's output is represented in discrete steps."
            },
            "hard": {
              "question": "Why might a simple analog temperature sensor need extra circuitry to work with a digital microcontroller?",
              "choices": [
                "Its smoothly varying signal must be converted into discrete digital values",
                "Analog sensors cannot detect temperature under any circumstances",
                "Digital microcontrollers cannot use any kind of sensor",
                "Analog signals are always more accurate than digital ones"
              ],
              "correct": 0,
              "explanation": "A microcontroller processes discrete digital values, so a continuously varying analog signal needs to be converted first."
            },
            "bonus": {
              "question": "Which of these is an example of a digital sensor reading?",
              "choices": [
                "A button reporting either pressed or not pressed",
                "A dimmer switch smoothly adjusting brightness",
                "A volume knob turned partway up",
                "A thermometer's mercury rising gradually"
              ],
              "correct": 0,
              "explanation": "A button that is either pressed or not pressed has only two discrete states, which is a digital reading."
            }
          },
          {
            "id": "adc",
            "easy": {
              "question": "What does an ADC, or analog to digital converter, do?",
              "choices": [
                "It converts a smoothly varying analog signal into digital values",
                "It converts digital files into printed paper",
                "It permanently deletes an analog signal",
                "It converts electricity into Wi-Fi signals"
              ],
              "correct": 0,
              "explanation": "An ADC takes a continuously varying analog signal and converts it into a series of discrete digital values a computer can use."
            },
            "hard": {
              "question": "Why does a microcontroller reading an analog microphone signal need an ADC?",
              "choices": [
                "The microcontroller can only process discrete digital values, not analog ones",
                "Microphones do not produce any kind of electrical signal",
                "ADCs are only used for converting text into numbers",
                "The microphone's signal is already fully digital"
              ],
              "correct": 0,
              "explanation": "Since the microcontroller works in digital values, the ADC bridges the gap by converting the analog microphone signal."
            },
            "bonus": {
              "question": "Which task requires an ADC?",
              "choices": [
                "Reading a smoothly varying light sensor digitally",
                "Turning an LED fully on or fully off",
                "Reading a simple button press event",
                "Sending a digital file over the internet"
              ],
              "correct": 0,
              "explanation": "A smoothly varying light sensor produces an analog signal, which needs an ADC to be read by a digital microcontroller."
            }
          },
          {
            "id": "pwm",
            "easy": {
              "question": "What does PWM, or pulse width modulation, allow a microcontroller to do?",
              "choices": [
                "Simulate a varying power level by switching fast",
                "Permanently store data on a hard drive",
                "Convert digital signals into spoken words",
                "Measure the temperature of a room"
              ],
              "correct": 0,
              "explanation": "PWM rapidly switches a digital signal on and off, and adjusting that ratio simulates a varying average power level."
            },
            "hard": {
              "question": "How does PWM let a digital output pin control something like an LED's brightness?",
              "choices": [
                "Switching the pin on and off quickly changes the LED's average brightness",
                "The pin outputs a smoothly varying voltage on its own",
                "PWM has no actual effect on LED brightness",
                "It permanently sets the LED to full brightness only"
              ],
              "correct": 0,
              "explanation": "By varying how much of the time the pin is on versus off, PWM changes the LED's perceived average brightness."
            },
            "bonus": {
              "question": "Which of these is a common use of PWM?",
              "choices": [
                "Controlling the speed of a small motor",
                "Permanently storing a file",
                "Converting text into binary",
                "Measuring room humidity"
              ],
              "correct": 0,
              "explanation": "PWM is commonly used to control motor speed by adjusting the average power delivered to the motor."
            }
          },
          {
            "id": "common-sensor-types",
            "easy": {
              "question": "Which of these is a common type of sensor used in embedded projects?",
              "choices": [
                "A temperature sensor",
                "A keyboard shortcut",
                "A programming language",
                "A software license"
              ],
              "correct": 0,
              "explanation": "A temperature sensor is a physical component that reads real world conditions, unlike the other listed options."
            },
            "hard": {
              "question": "Why might a weather station project use several different sensor types together?",
              "choices": [
                "Each sensor measures a different real world condition",
                "A single sensor can measure every condition",
                "Using multiple sensors is required by law",
                "Different sensor types cannot be used together"
              ],
              "correct": 0,
              "explanation": "Different sensors specialize in different measurements, so combining them builds a fuller picture of conditions."
            },
            "bonus": {
              "question": "Which pairing correctly matches a sensor with what it measures?",
              "choices": [
                "A light sensor measuring brightness",
                "A light sensor measuring sound",
                "A temperature sensor measuring brightness",
                "A humidity sensor measuring sound"
              ],
              "correct": 0,
              "explanation": "A light sensor is specifically built to measure brightness, unlike the mismatched pairings in the other options."
            }
          },
          {
            "id": "signal-noise",
            "easy": {
              "question": "What does 'noise' mean when talking about an electrical signal?",
              "choices": [
                "Unwanted random variations that interfere with the real signal",
                "The literal sound a computer makes",
                "A type of computer virus",
                "The brand name of a sensor"
              ],
              "correct": 0,
              "explanation": "Signal noise refers to unwanted, random fluctuations that can distort or interfere with the actual data being measured."
            },
            "hard": {
              "question": "Why might an engineer average several sensor readings together instead of using just one?",
              "choices": [
                "Averaging can reduce the effect of random noise",
                "Averaging always makes a sensor's readings less accurate",
                "A single reading is always the most accurate",
                "Averaging permanently disables the entire sensor"
              ],
              "correct": 0,
              "explanation": "Random noise tends to cancel out when you average multiple readings, giving a more stable, reliable result."
            },
            "bonus": {
              "question": "Which situation describes signal noise affecting a sensor reading?",
              "choices": [
                "A temperature sensor's reading jitters slightly due to electrical interference",
                "A sensor reading stays perfectly identical every single time",
                "A sensor is disconnected and reads exactly zero",
                "A sensor is replaced with a brand new one"
              ],
              "correct": 0,
              "explanation": "Small, random jitter caused by interference is a textbook example of noise affecting a sensor's reading."
            }
          }
        ]
      },
      {
        "id": "hardware-power-batteries",
        "title": "Power & Batteries Basics",
        "icon": "\ud83d\udd0b",
        "intro": [
          "This lesson covers the basics of power and batteries, the electrical foundation every embedded project depends on. By the end, you will understand the difference between DC and AC, what a battery's voltage rating means, what a voltage regulator does, what low power design means, and what a charging circuit does.",
          "DC, or direct current, flows steadily in one direction, while AC, or alternating current, regularly reverses direction. A phone charger converts the AC power from a wall outlet into the steady DC power that batteries and most electronics are built to use.",
          "A battery's voltage rating describes the electrical pressure it can supply, and it needs to match what a device is designed to use. Using a battery with too little voltage may fail to power a device, while too much voltage could damage it.",
          "A voltage regulator keeps output voltage steady even as input voltage varies. As a battery drains, its voltage can drift, so a regulator sits between the battery and a sensitive microchip to keep the supply reliable.",
          "A low power device is designed to use relatively little electrical energy, which matters most for anything running on a small battery. A wearable fitness tracker, for example, needs low power design to last days or weeks between charges.",
          "A charging circuit safely controls how power flows into a battery while it charges, typically slowing down and stopping as the battery nears full. This protects the battery from the damage or safety risk that overcharging can cause.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "dc-vs-ac",
            "easy": {
              "question": "What is the basic difference between DC and AC electricity?",
              "choices": [
                "DC flows in one constant direction, AC repeatedly reverses direction",
                "DC and AC are two names for the exact same thing",
                "AC only exists inside batteries, never in wall outlets",
                "DC can only power very large industrial machines"
              ],
              "correct": 0,
              "explanation": "Direct current flows steadily in one direction, while alternating current regularly reverses direction many times per second."
            },
            "hard": {
              "question": "Why does a phone charger need to convert AC from a wall outlet into DC?",
              "choices": [
                "Batteries and most electronics are built to run on steady DC power",
                "Wall outlets do not actually produce any usable electricity",
                "AC power cannot travel through any electrical cable",
                "DC power is only used inside large power plants"
              ],
              "correct": 0,
              "explanation": "Batteries and most small electronics need a steady DC supply, so the charger converts the wall's AC power into DC."
            },
            "bonus": {
              "question": "Which of these typically runs on DC power?",
              "choices": [
                "A battery powered flashlight",
                "The electricity supplied at a wall outlet",
                "A large industrial power line",
                "A neighborhood power transformer"
              ],
              "correct": 0,
              "explanation": "Batteries supply direct current, which is why battery powered devices like flashlights run on DC."
            }
          },
          {
            "id": "batteries",
            "easy": {
              "question": "What does a battery's voltage rating tell you?",
              "choices": [
                "The electrical pressure it can supply to a circuit",
                "How physically heavy the battery is",
                "How long the battery has been manufactured for",
                "The brand name of the battery"
              ],
              "correct": 0,
              "explanation": "Voltage describes the electrical pressure a battery provides, which needs to match what a device is designed to use."
            },
            "hard": {
              "question": "Why might a device stop working properly if you use a battery with the wrong voltage?",
              "choices": [
                "Too little voltage may not power it, too much could damage it",
                "Voltage has no real effect on how any device performs",
                "All batteries always supply the exact same voltage",
                "Devices automatically adjust to any voltage a battery provides"
              ],
              "correct": 0,
              "explanation": "Devices are designed around a specific voltage range, and going outside it can mean the device fails or gets damaged."
            },
            "bonus": {
              "question": "Which is a reasonable reason to check a battery's voltage before using it?",
              "choices": [
                "To make sure it matches the device's needs",
                "Voltage has no connection to a battery at all",
                "Checking voltage is only needed for solar panels",
                "All batteries are interchangeable regardless of voltage"
              ],
              "correct": 0,
              "explanation": "Matching a battery's voltage to what the device expects helps ensure it works correctly and safely."
            }
          },
          {
            "id": "voltage-regulation",
            "easy": {
              "question": "What does a 'voltage regulator' do in a circuit?",
              "choices": [
                "It keeps output voltage steady even if input voltage varies",
                "It permanently increases voltage without any limit",
                "It converts electricity into Wi-Fi signals",
                "It stores files like a hard drive"
              ],
              "correct": 0,
              "explanation": "A voltage regulator smooths out fluctuations, providing a steady, reliable voltage to the rest of the circuit."
            },
            "hard": {
              "question": "Why might a circuit need a voltage regulator between a battery and a sensitive microchip?",
              "choices": [
                "A battery's voltage can drift as it drains, which the chip cannot tolerate",
                "Regulators are only ever needed for very large machines",
                "Microchips can safely run on any voltage without limit",
                "Batteries always supply a perfectly constant voltage forever"
              ],
              "correct": 0,
              "explanation": "As a battery drains, its voltage can drift, and a regulator keeps the supply steady enough for a sensitive chip to rely on."
            },
            "bonus": {
              "question": "Which scenario shows a voltage regulator doing its job?",
              "choices": [
                "Keeping a steady voltage as the battery drains",
                "Randomly changing the voltage every few seconds",
                "Permanently disconnecting the circuit from power",
                "Increasing voltage without any limit at all"
              ],
              "correct": 0,
              "explanation": "Providing a steady output despite a changing input is exactly the core job of a voltage regulator."
            }
          },
          {
            "id": "power-consumption",
            "easy": {
              "question": "What does it mean when a device is described as 'low power'?",
              "choices": [
                "It uses relatively little electrical energy to operate",
                "It can never be turned off once started",
                "It only works when plugged directly into a wall",
                "It has no battery or power source at all"
              ],
              "correct": 0,
              "explanation": "A low power device is designed to use less electrical energy, often to extend battery life or reduce heat."
            },
            "hard": {
              "question": "Why might a wearable fitness tracker be designed to use very little power?",
              "choices": [
                "It needs to run for days or weeks on a small battery",
                "Low power devices always run faster than high power ones",
                "Power usage has no effect on battery life at all",
                "Wearables are never actually powered by batteries"
              ],
              "correct": 0,
              "explanation": "A small battery can only store limited energy, so low power design is essential for it to last a reasonable amount of time."
            },
            "bonus": {
              "question": "Which design choice would most likely reduce a device's power consumption?",
              "choices": [
                "Putting the device to sleep when it is not actively being used",
                "Running every component at full power constantly, always",
                "Removing the battery from the device entirely",
                "Adding more bright, always on lights to the device"
              ],
              "correct": 0,
              "explanation": "Sleeping when idle is a common, effective way to cut power use, since most components draw far less energy at rest."
            }
          },
          {
            "id": "charging-circuits",
            "easy": {
              "question": "What is the basic job of a battery charging circuit?",
              "choices": [
                "To safely control how power flows into a battery while it charges",
                "To permanently disconnect a battery from all power forever",
                "To convert a battery into a completely different component",
                "To display an image on a screen"
              ],
              "correct": 0,
              "explanation": "A charging circuit manages how current flows into a battery, protecting it from being charged incorrectly or unsafely."
            },
            "hard": {
              "question": "Why do charging circuits typically stop or slow charging as a battery nears full?",
              "choices": [
                "Overcharging a battery can damage it or create a safety hazard",
                "Batteries actually charge faster the longer they stay at full",
                "Charging circuits are required to run forever with no limit",
                "A nearly full battery cannot accept any current at all"
              ],
              "correct": 0,
              "explanation": "Continuing to push current into an already full battery can degrade it or create a safety risk, so charging is controlled carefully."
            },
            "bonus": {
              "question": "Which behavior would you expect from a well designed charging circuit?",
              "choices": [
                "Charging slows down and stops as the battery approaches full",
                "It keeps pushing maximum current forever, even once full",
                "It permanently disables the battery once charging begins",
                "It has no way to detect the battery's current charge level"
              ],
              "correct": 0,
              "explanation": "Tapering off and stopping near full charge is exactly how a safe, well designed charging circuit is expected to behave."
            }
          }
        ]
      },
      {
        "id": "hardware-computer-architecture",
        "title": "Computer Architecture Basics",
        "icon": "\ud83c\udfd7\ufe0f",
        "intro": [
          "This lesson looks a bit deeper into how a computer's CPU and memory actually work together. By the end, you will understand the basic von Neumann architecture, what cache memory is for, what a bus does, what the instruction cycle is, and what it means for a CPU to be multicore.",
          "In the classic von Neumann architecture, the CPU and memory share the same space for both instructions and data. This means a program's code can, in principle, be read and treated much like any other data the computer works with.",
          "Cache memory is small, extremely fast memory that keeps frequently used data close to the CPU, similar to keeping frequently used tools on your desk instead of in a distant closet. The CPU checks its cache before going to slower main memory, saving time whenever the data is already there.",
          "A bus is the set of electrical pathways that carry data between components, like the CPU and memory. A wider bus can carry more bits at once, which generally means more data can move between components in the same amount of time.",
          "The instruction cycle describes the basic steps a CPU follows for every instruction. Fetch it from memory, decode what it means, then execute it. Decoding is necessary because an instruction is just raw bits until the CPU figures out what operation it represents.",
          "A multicore CPU contains multiple independent processing units on a single chip, each capable of working on tasks. This lets a computer run several demanding apps more smoothly, since different cores can genuinely work in parallel rather than competing for one core.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "von-neumann",
            "easy": {
              "question": "In the classic von Neumann architecture, what do the CPU and memory share?",
              "choices": [
                "The same memory space for both instructions and data",
                "Completely separate power supplies",
                "The exact same physical location on a desk",
                "A single shared monitor screen"
              ],
              "correct": 0,
              "explanation": "Von Neumann architecture stores both program instructions and data in the same memory, accessed by the CPU."
            },
            "hard": {
              "question": "Why is storing instructions and data in the same memory considered a defining feature of this architecture?",
              "choices": [
                "It means a program's code can be treated and manipulated like data",
                "It means the CPU never actually needs any memory at all",
                "It requires every computer to have two completely separate CPUs",
                "It means instructions and data can never both exist at the same time"
              ],
              "correct": 0,
              "explanation": "Since code lives in the same memory as data, it can, in principle, be read, moved, and even modified like any other data."
            },
            "bonus": {
              "question": "Which of these matches the basic von Neumann model?",
              "choices": [
                "A CPU that fetches both program instructions and data from shared memory",
                "A computer with absolutely no memory of any kind",
                "Two separate computers connected only by a printed cable diagram",
                "A calculator that cannot store any instructions at all"
              ],
              "correct": 0,
              "explanation": "Fetching both instructions and data from one shared memory is the defining trait of the von Neumann model."
            }
          },
          {
            "id": "cache-memory",
            "easy": {
              "question": "What is the purpose of a CPU's cache memory?",
              "choices": [
                "To store frequently used data close to the CPU",
                "To permanently store files when powered off",
                "To display images clearly on the screen",
                "To connect the computer to the internet"
              ],
              "correct": 0,
              "explanation": "Cache is small, extremely fast memory that keeps frequently used data close to the CPU, avoiding slower trips to main memory."
            },
            "hard": {
              "question": "Why does a CPU check its cache before going to main memory, or RAM, for data?",
              "choices": [
                "Cache is much faster to access than RAM, so it saves time",
                "Cache is always slower than RAM, so checking it wastes time",
                "The CPU is physically unable to access RAM directly at all",
                "Checking the cache permanently deletes the requested data"
              ],
              "correct": 0,
              "explanation": "Cache is built to be much faster than RAM, so checking it first can save significant time when the data is already there."
            },
            "bonus": {
              "question": "Which analogy best describes how cache memory works?",
              "choices": [
                "Keeping frequently used tools on your desk instead of in a distant closet",
                "Storing every tool you own in a closet on the other side of town",
                "Throwing away tools after using them a single time",
                "Buying a brand new tool every time you need one"
              ],
              "correct": 0,
              "explanation": "Keeping frequently used items nearby, rather than making a long trip for them each time, mirrors exactly what cache does."
            }
          },
          {
            "id": "buses",
            "easy": {
              "question": "In computer architecture, what is a 'bus'?",
              "choices": [
                "A set of electrical pathways that carry data between components",
                "A physical vehicle used to transport computer hardware",
                "A type of computer virus",
                "A brand of memory chip"
              ],
              "correct": 0,
              "explanation": "A bus is the set of wires and pathways that different components use to send data to and from each other."
            },
            "hard": {
              "question": "Why does a wider bus, capable of carrying more bits at once, generally improve performance?",
              "choices": [
                "It can move more data between components in the same amount of time",
                "A wider bus always makes a computer physically larger",
                "Bus width has no real effect on how fast data moves",
                "A wider bus permanently disables all other components"
              ],
              "correct": 0,
              "explanation": "Carrying more bits simultaneously means more data can move between components per cycle, improving overall throughput."
            },
            "bonus": {
              "question": "Which best describes the role of a bus inside a computer?",
              "choices": [
                "Carrying data between the CPU, memory, and other components",
                "Displaying images directly on the monitor",
                "Cooling down the CPU during heavy use",
                "Storing files permanently like a hard drive"
              ],
              "correct": 0,
              "explanation": "A bus is specifically the pathway that moves data between components, not a component that stores or displays anything itself."
            }
          },
          {
            "id": "instruction-cycle",
            "easy": {
              "question": "What are the basic steps of a CPU's instruction cycle?",
              "choices": [
                "Fetch an instruction, decode it, then execute it",
                "Print an instruction, delete it, then restart the computer",
                "Save an instruction to a hard drive forever",
                "Send an instruction directly to a printer"
              ],
              "correct": 0,
              "explanation": "The instruction cycle describes the CPU fetching an instruction from memory, decoding what it means, then executing it."
            },
            "hard": {
              "question": "Why does the CPU need to 'decode' an instruction before it can execute it?",
              "choices": [
                "It has to figure out what operation the instruction actually represents",
                "Decoding permanently deletes the instruction before it can run",
                "Instructions never need to be interpreted in any way",
                "Decoding converts the instruction into a printed document"
              ],
              "correct": 0,
              "explanation": "An instruction is stored as raw bits, so the CPU must decode it to determine exactly what operation to carry out."
            },
            "bonus": {
              "question": "Which sequence correctly matches the basic instruction cycle?",
              "choices": [
                "Fetch, then decode, then execute",
                "Execute, then fetch, then delete",
                "Decode, then print, then fetch",
                "Execute, then decode, then forget"
              ],
              "correct": 0,
              "explanation": "Fetch, decode, then execute is the standard order the CPU follows to process each instruction."
            }
          },
          {
            "id": "multicore",
            "easy": {
              "question": "What does it mean for a CPU to be 'multicore'?",
              "choices": [
                "It contains multiple independent processing units on one chip",
                "It can only ever run a single program at a time",
                "It has multiple separate power cables",
                "It stores data in multiple separate hard drives"
              ],
              "correct": 0,
              "explanation": "A multicore CPU packs multiple independent processing cores onto a single chip, each able to work on tasks."
            },
            "hard": {
              "question": "Why might a multicore CPU handle several running apps more smoothly than a single core CPU?",
              "choices": [
                "Different cores can work on different tasks at the same time",
                "Multicore CPUs are physically incapable of running any apps",
                "A single core can somehow run more apps than several cores",
                "Extra cores automatically delete unused applications"
              ],
              "correct": 0,
              "explanation": "With multiple cores, different tasks can genuinely run in parallel, rather than all competing for one single processing unit."
            },
            "bonus": {
              "question": "Which situation benefits most from a multicore CPU?",
              "choices": [
                "Running several demanding apps at the same time",
                "Displaying a single unchanging image with nothing else running",
                "Storing one small text file",
                "Charging a phone battery"
              ],
              "correct": 0,
              "explanation": "Running multiple demanding apps at once is exactly the kind of workload that benefits from multiple cores working in parallel."
            }
          }
        ]
      },
      {
        "id": "hardware-networking",
        "title": "Networking Hardware Basics",
        "icon": "\ud83d\udcf6",
        "intro": [
          "This lesson covers the basics of networking hardware, the physical pieces that connect your devices to each other and to the internet. By the end, you will understand what a router and a switch do, the tradeoffs between wired and wireless connections, what an IP address is, what network cables do, and why Wi-Fi signal strength changes.",
          "A router directs traffic between your home network and the internet, while a switch connects devices within a single network. They handle different jobs, even though both are common pieces of home networking hardware.",
          "A wired connection is typically more stable and consistent, while a wireless connection trades some of that consistency for freedom of movement. Competitive gaming or video calls often benefit from a wired connection's lower, more consistent latency.",
          "An IP address is a unique identifier that lets devices find each other on a network, similar to how a street address tells mail exactly where to be delivered. Every device on a network typically needs its own distinct address so traffic reaches the right one.",
          "Ethernet cables are the standard type used for wired home networking. A longer or lower quality cable can sometimes cause a slower or less reliable connection, since signal quality can degrade over distance or through poor construction.",
          "Wi-Fi signal strength typically weakens the farther you move from the router, since a wireless signal naturally spreads out and loses strength over distance. Thick walls or floors between you and the router can weaken it further by absorbing or blocking part of the signal.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "routers-switches",
            "easy": {
              "question": "What is the basic job of a router in a home network?",
              "choices": [
                "Directing traffic between your home network and the internet",
                "Permanently storing every file on your computer",
                "Displaying images on your monitor",
                "Charging your devices wirelessly"
              ],
              "correct": 0,
              "explanation": "A router directs data between devices on your local network and the wider internet, acting as the gateway between them."
            },
            "hard": {
              "question": "What is the basic difference between a router and a switch?",
              "choices": [
                "A router connects networks together, a switch connects devices within one network",
                "A router and a switch are two names for the exact same device",
                "A switch connects to the internet, while a router never does",
                "Switches can only ever connect exactly one single device"
              ],
              "correct": 0,
              "explanation": "A router connects separate networks, like your home network and the internet, while a switch links devices within a single network."
            },
            "bonus": {
              "question": "Which task is a router responsible for?",
              "choices": [
                "Directing traffic between your home devices and the internet",
                "Displaying a webpage's text and images",
                "Charging a laptop's battery",
                "Cooling down a computer's CPU"
              ],
              "correct": 0,
              "explanation": "Routing traffic between your local network and the internet is exactly the router's core responsibility."
            }
          },
          {
            "id": "wired-vs-wireless",
            "easy": {
              "question": "What is the basic tradeoff between a wired and a wireless network connection?",
              "choices": [
                "Wired is typically more stable, wireless offers more freedom of movement",
                "Wired and wireless connections always perform identically",
                "Wireless connections require a physical cable to work at all",
                "Wired connections can only ever connect a single device"
              ],
              "correct": 0,
              "explanation": "A wired connection tends to be more stable and consistent, while wireless trades some of that for the freedom to move around."
            },
            "hard": {
              "question": "Why might someone use a wired connection for gaming or video calls instead of Wi-Fi?",
              "choices": [
                "Wired connections tend to have lower and more consistent latency",
                "Wired connections are always completely impossible to set up",
                "Wi-Fi is physically incapable of connecting to the internet",
                "Wired connections require no cable of any kind"
              ],
              "correct": 0,
              "explanation": "A wired connection is generally more consistent, with less interference and lower latency, which matters for real time activities."
            },
            "bonus": {
              "question": "Which situation would most benefit from a wired connection?",
              "choices": [
                "A competitive online game where consistent low latency matters",
                "A phone being carried around the house while browsing casually",
                "A laptop being used on a couch across the room",
                "A tablet being used outdoors in the backyard"
              ],
              "correct": 0,
              "explanation": "Consistent low latency matters most for competitive gaming, which is exactly where a wired connection's stability helps most."
            }
          },
          {
            "id": "ip-addresses",
            "easy": {
              "question": "What is an IP address, in simple terms?",
              "choices": [
                "A unique identifier for a device on a network",
                "The physical serial number printed on a computer's case",
                "A common type of harmful computer virus",
                "A well known brand of network cable"
              ],
              "correct": 0,
              "explanation": "An IP address identifies a device on a network, similar to how a mailing address identifies where to deliver a letter."
            },
            "hard": {
              "question": "Why does every device on the same network typically need a distinct IP address?",
              "choices": [
                "It lets data reach the correct device",
                "IP addresses have no real effect at all",
                "Every device must share one exact address",
                "Distinct addresses always disconnect every device involved"
              ],
              "correct": 0,
              "explanation": "A unique address ensures traffic meant for one device is actually delivered to that device, not accidentally to another."
            },
            "bonus": {
              "question": "Which analogy best describes what an IP address does?",
              "choices": [
                "A street address that tells mail exactly where to be delivered",
                "A random number with no purpose on a network",
                "The physical color of a network cable",
                "The brand name printed on a router"
              ],
              "correct": 0,
              "explanation": "Like a street address for mail, an IP address tells data exactly which device on the network it should reach."
            }
          },
          {
            "id": "network-cables",
            "easy": {
              "question": "What is the most common type of cable used for wired home networking?",
              "choices": [
                "An Ethernet cable",
                "A garden hose",
                "A guitar cable",
                "A power extension cord"
              ],
              "correct": 0,
              "explanation": "Ethernet cables are the standard type used to connect devices to a wired network."
            },
            "hard": {
              "question": "Why might a longer, lower quality network cable sometimes cause a slower or less reliable connection?",
              "choices": [
                "Cable length and quality can affect how reliably a signal travels",
                "Cable length and quality never have any effect on a connection",
                "Any cable of any length always performs identically",
                "Longer cables always make a connection instantly faster"
              ],
              "correct": 0,
              "explanation": "Signal quality can degrade over long distances or through poorly made cables, which can reduce speed or reliability."
            },
            "bonus": {
              "question": "Which of these is a wired networking cable?",
              "choices": [
                "An Ethernet cable connecting a computer to a router",
                "A power cable charging a phone",
                "A garden hose in the backyard",
                "A guitar cable connecting an instrument to an amplifier"
              ],
              "correct": 0,
              "explanation": "An Ethernet cable connecting a computer to a router is specifically a wired networking cable, unlike the other options."
            }
          },
          {
            "id": "wifi-signal",
            "easy": {
              "question": "Why does Wi-Fi signal strength typically get weaker the farther you move from the router?",
              "choices": [
                "The wireless signal spreads out and loses strength over distance",
                "Wi-Fi signal strength has no real connection to distance at all",
                "Moving farther away always makes the signal instantly stronger",
                "Wi-Fi signals only work at one exact fixed distance"
              ],
              "correct": 0,
              "explanation": "Like sound or light, a wireless signal spreads out and naturally weakens the farther it has to travel."
            },
            "hard": {
              "question": "Why might thick walls or floors between you and the router reduce your Wi-Fi signal?",
              "choices": [
                "Physical obstacles can absorb or block part of the wireless signal",
                "Walls always make a wireless signal instantly stronger",
                "Wi-Fi signals cannot travel through the air at all",
                "Obstacles have no effect whatsoever on a wireless signal"
              ],
              "correct": 0,
              "explanation": "Solid materials like walls and floors can absorb or block part of the signal, weakening it as it tries to pass through."
            },
            "bonus": {
              "question": "Which change would most likely improve a weak Wi-Fi signal in a room?",
              "choices": [
                "Moving the router closer, or adding an extender",
                "Moving the router into a locked basement box",
                "Turning off the router completely and fully",
                "Removing the router's antenna completely"
              ],
              "correct": 0,
              "explanation": "Reducing distance and obstacles, such as moving the router closer or adding an extender, is a direct way to improve signal strength."
            }
          }
        ]
      },
      {
        "id": "hardware-prototyping",
        "title": "Prototyping & PCBs Basics",
        "icon": "\ud83e\uddf0",
        "intro": [
          "This lesson covers the basics of prototyping electronics, the tools and process used to build and test a circuit before it becomes a finished product. By the end, you will understand what a breadboard is for, what soldering does, what a PCB is, what a multimeter is used for, and what a datasheet provides.",
          "A breadboard lets you build and test a circuit without soldering anything permanently, making it easy to rearrange or fix a design. This makes it a natural first step before committing to a permanent, soldered version of a circuit.",
          "Soldering permanently joins a component to a circuit board using melted metal, creating a connection that will not come loose from vibration or an accidental bump. This makes it a better choice than a breadboard for a finished, durable product.",
          "A PCB, or printed circuit board, has electrical pathways built directly into it, letting components connect without loose wires. Companies design custom PCBs for finished products because they are compact, durable, and consistent across mass production.",
          "A multimeter measures electrical properties like voltage, current, and resistance in a circuit. Checking a circuit with a multimeter before applying power can catch problems, like a short circuit, before they cause any damage.",
          "A component's datasheet documents its specifications, like safe voltage limits and what each pin does. Checking a datasheet before wiring a new sensor into a project confirms exactly how that specific part expects to be connected.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "breadboards",
            "easy": {
              "question": "What is a breadboard used for in electronics?",
              "choices": [
                "Building and testing circuits without soldering anything",
                "Permanently gluing components together",
                "Cooking food while working on a project",
                "Displaying images on a screen"
              ],
              "correct": 0,
              "explanation": "A breadboard lets you connect components together temporarily, making it easy to build and test a circuit before committing to it."
            },
            "hard": {
              "question": "Why might someone prototype a circuit on a breadboard before soldering it onto a permanent board?",
              "choices": [
                "It lets them test and change the design easily",
                "Breadboards permanently weld every component in place",
                "Soldering is always faster than a breadboard",
                "Breadboards can only be used a single time"
              ],
              "correct": 0,
              "explanation": "A breadboard makes it easy to rearrange or fix a circuit, which is valuable before locking in a permanent, soldered version."
            },
            "bonus": {
              "question": "Which situation is a good use for a breadboard?",
              "choices": [
                "Testing a new circuit idea before making it permanent",
                "Permanently mounting a finished product for sale",
                "Cooking a meal in a kitchen",
                "Charging a phone overnight"
              ],
              "correct": 0,
              "explanation": "Testing and experimenting with a circuit idea is exactly the situation a breadboard is designed for."
            }
          },
          {
            "id": "soldering",
            "easy": {
              "question": "What is soldering used for in electronics?",
              "choices": [
                "Permanently joining components to a circuit board with melted metal",
                "Measuring the voltage of a battery",
                "Displaying images on a computer screen",
                "Connecting to a Wi-Fi network"
              ],
              "correct": 0,
              "explanation": "Soldering melts a metal alloy to permanently join a component's leads to a circuit board, creating a solid electrical connection."
            },
            "hard": {
              "question": "Why is a permanent soldered connection generally more reliable than a breadboard connection for a finished product?",
              "choices": [
                "It will not come loose from vibration or accidental bumps",
                "Soldering makes a connection weaker than pushing it into a breadboard",
                "Breadboard connections are permanently welded and cannot move",
                "Soldered connections are removed the instant they are made"
              ],
              "correct": 0,
              "explanation": "A soldered joint stays firmly connected even under vibration or movement, unlike a breadboard connection that can shift loose."
            },
            "bonus": {
              "question": "Which situation calls for soldering rather than a breadboard?",
              "choices": [
                "Assembling a final product meant to be durable and permanent",
                "Quickly testing whether an idea for a circuit works at all",
                "Rearranging a circuit several times in one afternoon",
                "Trying out a different component in the same spot repeatedly"
              ],
              "correct": 0,
              "explanation": "A durable, permanent product is exactly the situation where soldering makes more sense than a temporary breadboard connection."
            }
          },
          {
            "id": "pcbs",
            "easy": {
              "question": "What does PCB stand for, and what is it?",
              "choices": [
                "Printed circuit board, a board with built in electrical connections",
                "Personal computer battery, a type of rechargeable battery",
                "Public code base, a shared programming project",
                "Portable charging block, a type of phone charger"
              ],
              "correct": 0,
              "explanation": "A printed circuit board has electrical pathways built directly into it, letting components connect without loose wires."
            },
            "hard": {
              "question": "Why might a company design a custom PCB instead of shipping a product built on a breadboard?",
              "choices": [
                "A PCB is compact, durable, and reliable enough for mass production",
                "Breadboards are always cheaper to manufacture at large scale",
                "PCBs cannot hold more than a single component at a time",
                "Breadboards are considered more durable than any PCB"
              ],
              "correct": 0,
              "explanation": "A PCB is compact and reliably manufactured at scale, which is essential for a finished product sold to many customers."
            },
            "bonus": {
              "question": "Which of these is a benefit of using a PCB over loose breadboard wiring?",
              "choices": [
                "It is compact, durable, and consistent from one unit to the next",
                "It cannot hold more than one single component ever",
                "It must be rebuilt completely from scratch every single time",
                "It is only usable for a single test and then discarded"
              ],
              "correct": 0,
              "explanation": "Consistency and durability across many units is exactly why PCBs are used for finished, mass produced products."
            }
          },
          {
            "id": "multimeters",
            "easy": {
              "question": "What is a multimeter used for?",
              "choices": [
                "Measuring voltage, current, and resistance",
                "Printing documents on paper",
                "Connecting to a Wi-Fi network",
                "Displaying video on a screen"
              ],
              "correct": 0,
              "explanation": "A multimeter is a tool for measuring electrical properties like voltage, current, and resistance in a circuit."
            },
            "hard": {
              "question": "Why might you use a multimeter to check a circuit before applying power to it?",
              "choices": [
                "To catch problems, like a short circuit, before they cause damage",
                "Multimeters can only be used after a circuit is already powered on",
                "Checking a circuit beforehand always causes more damage",
                "Multimeters have no ability to detect any circuit problems"
              ],
              "correct": 0,
              "explanation": "Checking beforehand can catch issues like a short circuit, preventing potential damage once real power is applied."
            },
            "bonus": {
              "question": "Which task would you use a multimeter for?",
              "choices": [
                "Checking whether a battery still holds its expected voltage",
                "Printing a document on paper",
                "Connecting a laptop to Wi-Fi",
                "Playing a video on a monitor"
              ],
              "correct": 0,
              "explanation": "Checking a battery's voltage is a classic, practical use of a multimeter's measuring capability."
            }
          },
          {
            "id": "datasheets",
            "easy": {
              "question": "What is a component 'datasheet' used for?",
              "choices": [
                "Providing detailed specifications and usage information for a part",
                "Displaying a company's advertisement for unrelated products",
                "Storing a user's personal files and photos",
                "Playing music through a speaker"
              ],
              "correct": 0,
              "explanation": "A datasheet documents a component's specifications, like voltage limits and pin layout, needed to use it correctly."
            },
            "hard": {
              "question": "Why might you check a datasheet before wiring a new sensor into a project?",
              "choices": [
                "To confirm details like voltage limits and which pin does what",
                "Datasheets never contain any information relevant to wiring",
                "Checking a datasheet always damages the component being used",
                "Every sensor is guaranteed to be wired in the exact same way"
              ],
              "correct": 0,
              "explanation": "A datasheet tells you exactly how a specific part expects to be wired and powered, which varies between components."
            },
            "bonus": {
              "question": "Which information would you expect to find in a component's datasheet?",
              "choices": [
                "The voltage range the component can safely operate within",
                "The current weather forecast for your city",
                "A list of unrelated products the company also sells",
                "A recipe for baking a cake"
              ],
              "correct": 0,
              "explanation": "Safe operating voltage range is exactly the kind of technical detail a datasheet is meant to document."
            }
          }
        ]
      },
      {
        "id": "hardware-storage-tech",
        "title": "Storage Technologies Basics",
        "icon": "\ud83d\udcbd",
        "intro": [
          "This lesson covers storage technologies, the hardware responsible for actually holding onto your files and data. By the end, you will understand the difference between an HDD and an SSD, what read and write speed means, what storage capacity refers to, what a file system does, and why backups matter.",
          "A hard disk drive, or HDD, stores data on spinning magnetic disks, while a solid state drive, or SSD, stores it in flash memory chips with no moving parts. Because an SSD has nothing to spin up, it can access data almost instantly, which is why files and programs tend to load noticeably faster.",
          "Read and write speed describes how quickly a drive can retrieve stored data and save new data to it. A video editor working with large raw footage files benefits directly from a faster write speed, since those large files save to disk more quickly.",
          "Storage capacity refers to the total amount of data a drive can hold, usually measured in gigabytes or terabytes. Someone working regularly with large video files often needs higher capacity, since those files accumulate storage space quickly.",
          "A file system organizes how files and folders are stored and located on a drive, giving the computer a reliable way to find and manage every file. Without that structure, there would be no consistent way to track where each file actually lives.",
          "Keeping a backup of important files matters because a storage drive can fail unexpectedly, and a backup protects against losing that data. Storing the backup on a completely separate drive matters too, since if the original drive fails entirely, a backup living only on that same drive would be lost right along with it.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "hdd-vs-ssd",
            "easy": {
              "question": "What is the basic difference between an HDD and an SSD?",
              "choices": [
                "An HDD spins disks, an SSD uses flash memory chips",
                "HDD and SSD are two names for the same technology",
                "An SSD spins disks, an HDD uses flash memory chips",
                "HDDs and SSDs never actually store any data"
              ],
              "correct": 0,
              "explanation": "A hard disk drive stores data on spinning magnetic disks, while a solid state drive stores it in flash memory chips with no moving parts."
            },
            "hard": {
              "question": "Why do SSDs generally load files and start programs faster than HDDs?",
              "choices": [
                "SSDs have no moving parts, so data loads almost instantly",
                "SSDs are always physically larger than any HDD",
                "HDDs are not capable of storing any files",
                "SSDs must spin up a disk before every read"
              ],
              "correct": 0,
              "explanation": "Without a spinning disk to wait for, an SSD can access data almost instantly, which is why it feels noticeably faster."
            },
            "bonus": {
              "question": "Which of these is a defining feature of an SSD?",
              "choices": [
                "It has no moving mechanical parts",
                "It always spins a physical disk to read data",
                "It can never be used to store a file",
                "It is always slower than a traditional HDD"
              ],
              "correct": 0,
              "explanation": "Having no moving mechanical parts is exactly what distinguishes a solid state drive from a spinning hard disk drive."
            }
          },
          {
            "id": "read-write-speed",
            "easy": {
              "question": "What does a storage drive's 'read and write speed' describe?",
              "choices": [
                "How quickly it can retrieve and save data",
                "The physical weight of the drive",
                "The brand name printed on the drive",
                "The color of the drive's case"
              ],
              "correct": 0,
              "explanation": "Read and write speed measures how quickly a drive can retrieve stored data and save new data to it."
            },
            "hard": {
              "question": "Why might a video editor prefer a drive with a fast write speed?",
              "choices": [
                "Large raw footage saves to disk more quickly",
                "Write speed has no effect on editing performance",
                "A slow write speed always improves video quality",
                "Video files are never saved to a storage drive"
              ],
              "correct": 0,
              "explanation": "Faster write speeds mean large video files transfer to disk more quickly, which matters a lot during active editing work."
            },
            "bonus": {
              "question": "Which task would benefit most from a faster storage read speed?",
              "choices": [
                "Quickly loading a large file right away",
                "Choosing a name for a new folder",
                "Adjusting your screens overall brightness",
                "Connecting a keyboard to your computer"
              ],
              "correct": 0,
              "explanation": "Loading a large file quickly depends directly on how fast the drive can read that stored data."
            }
          },
          {
            "id": "storage-capacity",
            "easy": {
              "question": "What does a storage drive's 'capacity' refer to?",
              "choices": [
                "The total amount of data it can hold",
                "How fast the drive can read data",
                "The brand name of the manufacturer",
                "The physical color of the drive"
              ],
              "correct": 0,
              "explanation": "Capacity describes the total amount of data a storage drive is able to hold, usually measured in gigabytes or terabytes."
            },
            "hard": {
              "question": "Why might someone need a higher capacity drive if they work with large video files regularly?",
              "choices": [
                "Large files take up significantly more storage over time",
                "Capacity has no connection to how many files fit",
                "Video files never actually take up storage space",
                "A higher capacity drive is always slower"
              ],
              "correct": 0,
              "explanation": "Large video files accumulate storage space quickly, so working with them regularly often requires higher total capacity."
            },
            "bonus": {
              "question": "Which situation would most likely require a higher storage capacity?",
              "choices": [
                "Storing thousands of high resolution photos and videos",
                "Saving a single short text file",
                "Storing one small configuration setting",
                "Saving a single email address"
              ],
              "correct": 0,
              "explanation": "Thousands of high resolution photos and videos take up far more space, making higher capacity genuinely necessary."
            }
          },
          {
            "id": "file-systems",
            "easy": {
              "question": "What is the basic job of a 'file system' on a storage drive?",
              "choices": [
                "Organizing how files and folders are stored",
                "Physically spinning the storage drive's disk",
                "Connecting the computer to a printer",
                "Displaying images on a monitor"
              ],
              "correct": 0,
              "explanation": "A file system organizes how data is structured on a drive, so the computer can reliably find and manage every file."
            },
            "hard": {
              "question": "Why does a computer need a file system instead of writing data anywhere on the drive?",
              "choices": [
                "Without it, there is no reliable way to find files again",
                "File systems always slow down every storage drive",
                "Data can only be written to one location on any drive",
                "File systems are optional and never affect anything"
              ],
              "correct": 0,
              "explanation": "Without a consistent structure, there would be no reliable way to track where each file is stored and retrieve it later."
            },
            "bonus": {
              "question": "Which of these is the responsibility of a file system?",
              "choices": [
                "Keeping track of where each file is stored",
                "Determining the brightness of your monitor",
                "Choosing what color a folder icon appears",
                "Connecting your computer to Wi-Fi"
              ],
              "correct": 0,
              "explanation": "Tracking exactly where each file lives on the drive is a core responsibility of a file system."
            }
          },
          {
            "id": "backups",
            "easy": {
              "question": "Why is it recommended to keep a backup copy of important files?",
              "choices": [
                "A drive can fail, and a backup protects against losing data",
                "Backups always make the original files run faster",
                "Storage drives are physically incapable of ever failing",
                "Keeping a backup permanently deletes the original files"
              ],
              "correct": 0,
              "explanation": "Storage drives can fail without warning, so a backup ensures your important data is not lost if that happens."
            },
            "hard": {
              "question": "Why might someone keep a backup on a separate drive, rather than another folder on the same drive?",
              "choices": [
                "If the original drive fails, a separate backup still survives",
                "A backup on the same drive is always somehow safer",
                "Separate drives cannot store any backup data",
                "Backups only work in the exact same folder"
              ],
              "correct": 0,
              "explanation": "If the whole drive fails, anything stored only on that same drive, including a backup folder, would be lost along with it."
            },
            "bonus": {
              "question": "Which situation shows a good backup practice?",
              "choices": [
                "Keeping an important project copied on a separate drive",
                "Storing your only copy on a single failing drive",
                "Deleting your only backup to free up space",
                "Never checking whether your backup actually saved"
              ],
              "correct": 0,
              "explanation": "Keeping a copy on a genuinely separate drive is exactly the kind of practice that protects against losing your only copy."
            }
          }
        ]
      },
      {
        "id": "hardware-cooling-thermal",
        "title": "Cooling & Thermal Management",
        "icon": "\ud83e\uddca",
        "intro": [
          "This lesson covers cooling and thermal management, the systems that keep computer hardware from overheating. By the end, you will understand why computers need cooling at all, what heat sinks and fans do, what thermal paste is for, what thermal throttling is, and what liquid cooling does differently.",
          "Running electricity through a chip naturally generates heat, and too much heat can damage components or make them behave unreliably. Managing that heat is essential for keeping a computer stable under real workloads.",
          "A heat sink is a metal block that absorbs heat from a chip and spreads it out, while a fan moves air across it to carry that heat away. Together they form the most common cooling setup in everyday computers.",
          "Thermal paste fills the microscopic gaps between a chip and its heat sink, since even a smooth metal surface has tiny imperfections that would otherwise trap insulating air. Better contact means heat transfers more efficiently.",
          "Thermal throttling is when a chip deliberately slows itself down to avoid overheating, sacrificing performance for safety. It is a protective response, not a hardware failure, and performance recovers once temperatures drop.",
          "Liquid cooling moves heat away using a circulating fluid instead of only air, which can carry heat away more efficiently for a given size. This lets some systems run cooler or quieter than air cooling alone.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "why-computers-need-cooling",
            "easy": {
              "question": "Why does running a computer chip generate heat?",
              "choices": [
                "Electricity flowing through it naturally produces heat",
                "Chips generate heat only when they are turned off",
                "Heat comes only from the monitor, never the chip",
                "Cooling itself is what generates the heat"
              ],
              "correct": 0,
              "explanation": "Electrical current flowing through a chip's circuits naturally produces heat as a byproduct."
            },
            "hard": {
              "question": "Why can too much heat damage or destabilize a computer chip?",
              "choices": [
                "Excess heat can degrade components or cause errors",
                "Heat always makes a chip run faster with no downside",
                "Chips are completely unaffected by any amount of heat",
                "More heat always improves a chip's long term reliability"
              ],
              "correct": 0,
              "explanation": "Excessive heat can physically stress components and cause unpredictable errors, which is why managing it matters."
            },
            "bonus": {
              "question": "Which situation shows why cooling matters for a computer?",
              "choices": [
                "A chip running hot under a heavy workload needs airflow",
                "A computer that is turned off and unplugged",
                "A screen displaying a single static image",
                "A keyboard sitting unused on a desk"
              ],
              "correct": 0,
              "explanation": "A chip working hard under load generates real heat, making proper cooling directly relevant in that situation."
            }
          },
          {
            "id": "heat-sinks-fans",
            "easy": {
              "question": "What does a heat sink do?",
              "choices": [
                "Absorbs heat from a chip and spreads it out",
                "Generates additional heat inside a computer",
                "Displays images on a computer's monitor",
                "Connects a computer to a Wi-Fi network"
              ],
              "correct": 0,
              "explanation": "A heat sink is a metal component that absorbs and spreads out heat, increasing the surface area it can escape from."
            },
            "hard": {
              "question": "Why does a fan usually work alongside a heat sink instead of on its own?",
              "choices": [
                "Moving air carries heat away from the heat sink faster",
                "Fans generate more heat than they remove from a chip",
                "Heat sinks are not able to absorb heat without a fan",
                "Fans replace the need for the heat sink entirely"
              ],
              "correct": 0,
              "explanation": "The fan actively moves air across the heat sink, helping carry away the heat the sink has absorbed."
            },
            "bonus": {
              "question": "Which of these best describes a heat sink and fan working together?",
              "choices": [
                "The sink spreads heat out, and the fan blows it away",
                "The fan generates heat, and the sink stores it forever",
                "Neither part actually interacts with heat in any way",
                "The sink displays temperature readings on a small screen"
              ],
              "correct": 0,
              "explanation": "The heat sink spreads and absorbs heat, while the fan actively moves air to carry that heat away from the system."
            }
          },
          {
            "id": "thermal-paste",
            "easy": {
              "question": "What is thermal paste used for?",
              "choices": [
                "Filling tiny gaps between a chip and its heat sink",
                "Permanently gluing a chip to a circuit board",
                "Cleaning dust off a computer's fan blades",
                "Protecting a chip from electrical static shocks"
              ],
              "correct": 0,
              "explanation": "Thermal paste fills microscopic surface gaps, improving contact so heat transfers more efficiently to the heat sink."
            },
            "hard": {
              "question": "Why does even a smooth metal surface benefit from thermal paste?",
              "choices": [
                "Tiny surface imperfections would otherwise trap insulating air",
                "Metal surfaces are always perfectly smooth with no gaps at all",
                "Thermal paste has no real effect on heat transfer efficiency",
                "Air conducts heat better than any thermal paste ever could"
              ],
              "correct": 0,
              "explanation": "Microscopic imperfections leave gaps that trap air, which insulates rather than conducts, so paste fills those gaps instead."
            },
            "bonus": {
              "question": "Which situation shows thermal paste doing its job well?",
              "choices": [
                "Heat transfers efficiently between a chip and its heat sink",
                "A chip overheats due to a missing layer of paste",
                "A fan spins without any heat sink installed nearby",
                "A monitor displays a picture with no chip involved"
              ],
              "correct": 0,
              "explanation": "Efficient heat transfer between the chip and heat sink is exactly the outcome thermal paste is meant to enable."
            }
          },
          {
            "id": "thermal-throttling",
            "easy": {
              "question": "What is 'thermal throttling'?",
              "choices": [
                "A chip deliberately slowing down to avoid overheating",
                "A permanent hardware failure inside a chip",
                "A fan spinning faster than its rated speed",
                "A chip running at maximum speed forever"
              ],
              "correct": 0,
              "explanation": "Thermal throttling is a protective response where a chip reduces its own performance to manage rising temperatures."
            },
            "hard": {
              "question": "Why is thermal throttling considered a protective response rather than a hardware failure?",
              "choices": [
                "Performance recovers once the chip cools back down",
                "Throttling permanently damages the chip every time it happens",
                "A throttled chip can never return to full performance again",
                "Throttling only occurs after a chip is already broken"
              ],
              "correct": 0,
              "explanation": "Since performance returns once temperatures drop, throttling is a temporary safety measure, not permanent damage."
            },
            "bonus": {
              "question": "Which situation would likely trigger thermal throttling?",
              "choices": [
                "A chip running a demanding task with inadequate cooling",
                "A chip sitting completely idle at a cool temperature",
                "A computer that has been fully powered off for hours",
                "A monitor displaying a simple, unchanging image"
              ],
              "correct": 0,
              "explanation": "A demanding workload combined with insufficient cooling is a classic scenario that can trigger thermal throttling."
            }
          },
          {
            "id": "liquid-cooling",
            "easy": {
              "question": "What does liquid cooling use to move heat away, instead of relying only on air?",
              "choices": [
                "A circulating fluid",
                "A stream of compressed air",
                "A block of solid ice",
                "A beam of focused light"
              ],
              "correct": 0,
              "explanation": "Liquid cooling circulates a fluid through the system to carry heat away, rather than relying solely on moving air."
            },
            "hard": {
              "question": "Why might liquid cooling allow a system to run cooler or quieter than air cooling alone?",
              "choices": [
                "Liquid can carry heat away more efficiently for a given size",
                "Liquid cooling always removes the need for any airflow anywhere",
                "Air always conducts heat better than any liquid could",
                "Liquid cooling generates more heat than it actually removes"
              ],
              "correct": 0,
              "explanation": "Because liquid can absorb and move heat efficiently, it can achieve strong cooling performance in a more compact space."
            },
            "bonus": {
              "question": "Which situation is a typical use case for liquid cooling?",
              "choices": [
                "A high performance system needing quiet, effective cooling",
                "A device that generates no heat whatsoever",
                "A computer that is permanently powered off",
                "A screen simply displaying a static wallpaper image"
              ],
              "correct": 0,
              "explanation": "A high performance system that needs strong yet quiet cooling is exactly where liquid cooling is commonly chosen."
            }
          }
        ]
      },
      {
        "id": "hardware-motors-actuators",
        "title": "Motors & Actuators Basics",
        "icon": "\ud83d\udee4\ufe0f",
        "intro": [
          "This lesson covers motors and actuators, the components that let embedded systems and robots actually move. By the end, you will understand what a DC motor does, what a servo motor is, what a stepper motor does differently, what a motor driver is for, and why actuator feedback matters.",
          "A DC motor spins continuously when powered, converting electrical energy into rotational movement. It is simple and common, but on its own it does not know its exact position.",
          "A servo motor combines a motor with built in feedback, letting it move to and hold a specific position precisely. This makes servos useful whenever exact positioning matters, like steering a small robot's wheel.",
          "A stepper motor moves in small, precise, fixed increments called steps, rather than spinning continuously. This makes it useful for tasks needing accurate, repeatable movement, like positioning a printer's print head.",
          "A motor driver sits between a small microcontroller and a motor, since a microcontroller usually cannot supply enough current to run a motor directly. The driver amplifies the control signal into something strong enough to actually move the motor.",
          "Actuator feedback means a system can sense the actual result of its own movement, not just assume it happened as commanded. Without feedback, a system has no way to detect and correct a movement that did not go as planned.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "dc-motors",
            "easy": {
              "question": "What does a basic DC motor do when powered?",
              "choices": [
                "It spins continuously, producing rotational movement",
                "It stays still no matter how much power it gets",
                "It only moves in small, fixed steps",
                "It converts rotation into stored electrical energy"
              ],
              "correct": 0,
              "explanation": "A DC motor converts electrical energy into continuous rotational movement as long as it remains powered."
            },
            "hard": {
              "question": "Why does a basic DC motor not know its own exact position on its own?",
              "choices": [
                "It has no built in way to sense or report its rotation",
                "DC motors always stop at the exact same position every time",
                "Position sensing is built into every DC motor by default",
                "DC motors are physically unable to rotate at all"
              ],
              "correct": 0,
              "explanation": "Without added sensors, a simple DC motor has no mechanism to report exactly how far it has turned."
            },
            "bonus": {
              "question": "Which task is a basic DC motor commonly used for?",
              "choices": [
                "Spinning a simple fan or a wheel continuously",
                "Precisely positioning a robotic arm to an exact angle",
                "Measuring the temperature of a nearby room",
                "Storing data permanently like a hard drive"
              ],
              "correct": 0,
              "explanation": "Continuous spinning tasks, like powering a fan or a simple wheel, are a classic use for a basic DC motor."
            }
          },
          {
            "id": "servo-motors",
            "easy": {
              "question": "What makes a servo motor different from a basic DC motor?",
              "choices": [
                "It has built in feedback to hold a precise position",
                "It can only ever spin in one single fixed direction",
                "It cannot be controlled by any microcontroller at all",
                "It generates electricity instead of consuming it"
              ],
              "correct": 0,
              "explanation": "A servo motor combines a motor with feedback, letting it move to and hold an exact position reliably."
            },
            "hard": {
              "question": "Why might a small robot use a servo motor to steer its wheels?",
              "choices": [
                "Precise, controllable positioning matters for accurate steering",
                "Servo motors are physically incapable of holding any position",
                "Steering never actually requires any specific motor position",
                "Servo motors can only spin continuously, never holding still"
              ],
              "correct": 0,
              "explanation": "Steering needs precise, repeatable angles, which is exactly what a servo motor's positional feedback provides."
            },
            "bonus": {
              "question": "Which task is well suited to a servo motor?",
              "choices": [
                "Moving a robotic arm joint to a specific angle",
                "Spinning a simple desk fan continuously and freely",
                "Storing a file permanently on a hard drive",
                "Displaying an image on a computer monitor"
              ],
              "correct": 0,
              "explanation": "Moving to and holding a precise angle is exactly the strength a servo motor is built to provide."
            }
          },
          {
            "id": "stepper-motors",
            "easy": {
              "question": "How does a stepper motor typically move?",
              "choices": [
                "In small, precise, fixed increments called steps",
                "By spinning continuously with no distinct stopping points",
                "By staying completely motionless at all times",
                "By moving only when submerged in liquid"
              ],
              "correct": 0,
              "explanation": "A stepper motor advances in small, discrete steps, rather than spinning smoothly and continuously."
            },
            "hard": {
              "question": "Why might a 3D printer use a stepper motor to position its print head?",
              "choices": [
                "Accurate, repeatable movement matters for precise positioning",
                "Stepper motors are unable to move in a controlled way",
                "Print heads never actually need to move with any precision",
                "Stepper motors can only be used for continuous spinning tasks"
              ],
              "correct": 0,
              "explanation": "Precise, repeatable steps let a printer position its head accurately and consistently for each pass."
            },
            "bonus": {
              "question": "Which of these best matches how a stepper motor behaves?",
              "choices": [
                "Moving forward in small, distinct steps on command",
                "Spinning freely and continuously with no defined steps",
                "Remaining permanently locked in a single fixed position",
                "Generating electricity instead of consuming any at all"
              ],
              "correct": 0,
              "explanation": "Moving in small, distinct, commanded steps is the defining behavior that sets a stepper motor apart."
            }
          },
          {
            "id": "motor-drivers",
            "easy": {
              "question": "Why does a motor usually need a 'motor driver' between it and a microcontroller?",
              "choices": [
                "A microcontroller cannot supply enough current to run a motor directly",
                "Motor drivers are only used to charge batteries",
                "Microcontrollers always provide more current than any motor needs",
                "Motors never require any additional current at all"
              ],
              "correct": 0,
              "explanation": "A microcontroller's output is too weak to drive a motor directly, so a driver amplifies it into something strong enough."
            },
            "hard": {
              "question": "What does a motor driver do with the microcontroller's control signal?",
              "choices": [
                "Amplifies it into something strong enough to move the motor",
                "Deletes the signal before it reaches the motor",
                "Converts the signal into a spoken audio message",
                "Sends the signal directly to a display screen instead"
              ],
              "correct": 0,
              "explanation": "The driver takes the microcontroller's small signal and amplifies it into the higher current a motor actually needs."
            },
            "bonus": {
              "question": "Which situation shows why a motor driver is necessary?",
              "choices": [
                "A microcontroller alone cannot supply enough current for a motor",
                "A motor requires absolutely no electrical current to spin",
                "Microcontrollers are designed to output extremely high current",
                "Motor drivers are only needed for motors that never move"
              ],
              "correct": 0,
              "explanation": "The mismatch between a microcontroller's weak output and a motor's real current needs is exactly why a driver is required."
            }
          },
          {
            "id": "actuator-feedback",
            "easy": {
              "question": "What does 'actuator feedback' let a system do?",
              "choices": [
                "Sense the actual result of its own movement",
                "Move without using any electrical power at all",
                "Ignore every command it is given",
                "Generate heat instead of producing any movement"
              ],
              "correct": 0,
              "explanation": "Feedback lets a system verify that a commanded movement actually happened as expected, rather than just assuming it did."
            },
            "hard": {
              "question": "Why might a robotic arm need feedback to detect that it did not fully complete a movement?",
              "choices": [
                "Without feedback, it cannot tell a movement failed to happen correctly",
                "Feedback prevents a robotic arm from ever moving at all",
                "All commanded movements always succeed with no room for error",
                "Feedback is only relevant for arms that never move"
              ],
              "correct": 0,
              "explanation": "Without feedback, a system has no way to distinguish between a movement that succeeded and one that silently failed."
            },
            "bonus": {
              "question": "Which situation demonstrates the value of actuator feedback?",
              "choices": [
                "A robot detects its gripper did not fully close and adjusts",
                "A robot moves and never checks whether it actually worked",
                "A system with no sensors of any kind attached",
                "A motor that has been completely disconnected from power"
              ],
              "correct": 0,
              "explanation": "Detecting an incomplete movement and adjusting for it is a direct, practical example of actuator feedback in action."
            }
          }
        ]
      },
      {
        "id": "hardware-displays-output",
        "title": "Displays & Output Devices",
        "icon": "\ud83d\udda5\ufe0f",
        "intro": [
          "This lesson covers displays and output devices, the hardware that shows information back to you. By the end, you will understand the difference between LCD and OLED screens, what resolution and pixels mean, what refresh rate is, how touchscreens work in more depth, and what display connectors do.",
          "An LCD screen works by filtering a separate backlight through liquid crystal layers, while an OLED screen has pixels that each produce their own light directly. This is why OLED screens can achieve truly black pixels by simply turning them off.",
          "Resolution describes how many individual pixels make up a display, usually given as a width by height count. More pixels packed into the same size screen generally means sharper, more detailed images.",
          "Refresh rate describes how many times per second a screen redraws its image, measured in hertz. A higher refresh rate can make motion look noticeably smoother, which matters for fast moving content like games.",
          "A touchscreen senses the location of a touch and reports it back to the device, letting your finger act as an input device on the same surface that displays output. This dual role is what makes touchscreens feel so direct to use.",
          "A display connector, like HDMI or DisplayPort, carries the video signal from a computer to a monitor. Different connectors can support different resolutions, refresh rates, and additional features like audio.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "lcd-vs-oled",
            "easy": {
              "question": "What is the basic difference between LCD and OLED displays?",
              "choices": [
                "OLED pixels produce their own light, LCD relies on a backlight",
                "LCD and OLED are simply two names for the same technology",
                "LCD pixels each produce their own light, OLED needs a backlight",
                "OLED screens are incapable of displaying any color at all"
              ],
              "correct": 0,
              "explanation": "OLED pixels emit their own light individually, while an LCD screen filters light from a separate backlight behind it."
            },
            "hard": {
              "question": "Why can OLED screens typically display deeper blacks than LCD screens?",
              "choices": [
                "An OLED pixel can turn off completely, producing no light at all",
                "LCD pixels can always turn off completely just like OLED",
                "OLED screens are physically unable to produce any dark colors",
                "Backlights always produce darker blacks than individual OLED pixels"
              ],
              "correct": 0,
              "explanation": "Since each OLED pixel can shut off entirely, a true black pixel emits no light, unlike an LCD pixel blocking a backlight."
            },
            "bonus": {
              "question": "Which of these is a defining trait of an LCD display?",
              "choices": [
                "It relies on a separate backlight shining through liquid crystals",
                "Each individual pixel produces its own light directly",
                "It cannot display any image without power at all",
                "It is only used in devices with no screen at all"
              ],
              "correct": 0,
              "explanation": "Relying on a backlight filtered through liquid crystal layers is the defining mechanism behind an LCD display."
            }
          },
          {
            "id": "resolution-pixels",
            "easy": {
              "question": "What does a display's 'resolution' describe?",
              "choices": [
                "How many individual pixels make up the screen",
                "How bright the screen can get at maximum setting",
                "How much electricity the screen consumes per hour",
                "The physical weight of the display in total"
              ],
              "correct": 0,
              "explanation": "Resolution describes the total count of individual pixels arranged across a display's width and height."
            },
            "hard": {
              "question": "Why does packing more pixels into the same size screen generally improve image sharpness?",
              "choices": [
                "Smaller, denser pixels can represent finer visual detail",
                "More pixels always make a screen physically larger overall",
                "Pixel count has no real connection to image sharpness",
                "Fewer pixels always produce a sharper image than more"
              ],
              "correct": 0,
              "explanation": "Smaller, more numerous pixels can represent finer detail, which is why higher pixel density looks sharper."
            },
            "bonus": {
              "question": "Which of these describes a higher resolution display compared to a lower one of the same size?",
              "choices": [
                "It packs more individual pixels into the same physical space",
                "It always uses significantly less electrical power",
                "It can only ever display a single fixed color",
                "It requires no display connector to function at all"
              ],
              "correct": 0,
              "explanation": "Packing more pixels into the same physical space is exactly what distinguishes a higher resolution display."
            }
          },
          {
            "id": "refresh-rate",
            "easy": {
              "question": "What does a display's 'refresh rate' measure?",
              "choices": [
                "How many times per second the screen redraws its image",
                "How many total pixels the screen contains",
                "How much the screen weighs in total",
                "How long the screen has been manufactured for"
              ],
              "correct": 0,
              "explanation": "Refresh rate measures how frequently, in times per second, a display updates the image it shows."
            },
            "hard": {
              "question": "Why might a gamer prefer a monitor with a higher refresh rate?",
              "choices": [
                "Fast moving content can look noticeably smoother",
                "A higher refresh rate always makes a game run slower",
                "Refresh rate has no real effect on how motion appears",
                "Lower refresh rates always look smoother than higher ones"
              ],
              "correct": 0,
              "explanation": "A higher refresh rate updates the image more frequently, which can make fast motion appear smoother and clearer."
            },
            "bonus": {
              "question": "Which of these is measured directly by a display's refresh rate?",
              "choices": [
                "How many times the screen updates each second",
                "How many total pixels are packed into the screen",
                "How much power the display consumes at idle",
                "The physical size of the display in inches"
              ],
              "correct": 0,
              "explanation": "Refresh rate specifically measures the frequency of screen updates per second, distinct from resolution or size."
            }
          },
          {
            "id": "touchscreens-deep",
            "easy": {
              "question": "What does a touchscreen sense in order to work as an input device?",
              "choices": [
                "The location of a touch on its surface",
                "The temperature of the surrounding room",
                "The current time displayed on the device",
                "The battery level of the device itself"
              ],
              "correct": 0,
              "explanation": "A touchscreen detects where on its surface a touch occurs, translating that location into an input for the device."
            },
            "hard": {
              "question": "Why do touchscreens feel especially direct to use, compared to a separate mouse and monitor?",
              "choices": [
                "Input and output happen on the exact same surface at once",
                "Touchscreens are not able to display any output at all",
                "A mouse always responds faster than any touchscreen surface",
                "Touchscreens require a completely separate display to function"
              ],
              "correct": 0,
              "explanation": "Because touching the display itself produces the response, the interaction feels more immediate than using a separate input device."
            },
            "bonus": {
              "question": "Which of these is a touchscreen doing simultaneously?",
              "choices": [
                "Displaying output and sensing input on the same surface",
                "Only ever displaying output, with no input sensing at all",
                "Only ever sensing input, with no output display at all",
                "Neither displaying output nor sensing any input"
              ],
              "correct": 0,
              "explanation": "A touchscreen's defining trait is handling both output display and input sensing on the same physical surface."
            }
          },
          {
            "id": "display-connectors",
            "easy": {
              "question": "What is the basic job of a display connector, like HDMI?",
              "choices": [
                "Carrying the video signal from a computer to a monitor",
                "Physically cooling down an overheating display",
                "Storing files permanently like a hard drive",
                "Generating the electricity that powers a monitor"
              ],
              "correct": 0,
              "explanation": "A display connector like HDMI carries the video signal, delivering the image from a computer to a monitor."
            },
            "hard": {
              "question": "Why might different display connectors support different maximum resolutions or refresh rates?",
              "choices": [
                "Different connector standards carry different amounts of data",
                "All display connectors are always completely identical in capability",
                "Connectors have no real connection to resolution or refresh rate",
                "Resolution and refresh rate are decided only by the monitor"
              ],
              "correct": 0,
              "explanation": "Each connector standard is built to carry a certain amount of data, which limits the resolutions and refresh rates it supports."
            },
            "bonus": {
              "question": "Which of these is an example of a display connector?",
              "choices": [
                "HDMI",
                "USB flash drive",
                "Wi-Fi router",
                "SD memory card"
              ],
              "correct": 0,
              "explanation": "HDMI is a widely used standard specifically designed to carry video, and often audio, signals to a display."
            }
          }
        ]
      },
      {
        "id": "hardware-robotics-fundamentals",
        "title": "Robotics Fundamentals",
        "icon": "\ud83e\udd16",
        "intro": [
          "This lesson covers the fundamentals of robotics, the basic ideas behind how robots sense, decide, and act. By the end, you will understand what a robot generally is, what a control loop does, what a feedback system is, what degrees of freedom mean, and the difference between autonomous and teleoperated robots.",
          "A robot is a machine that can sense its environment, process that information, and take physical action based on it. Not every robot looks humanlike. Many are simple arms, wheeled platforms, or fixed machines built for one specific task.",
          "A control loop continuously checks a robot's current state against its intended goal, then adjusts its actions to close that gap. This cycle of sensing, comparing, and adjusting repeats constantly while the robot operates.",
          "A feedback system reports the actual result of an action back to the robot's controller, so it can correct course if something did not go as planned. Without feedback, a robot has no way to detect when its actions fail.",
          "Degrees of freedom describe the number of independent ways a robot, or one of its joints, can move. A simple hinge joint might have one degree of freedom, while a human shoulder has several.",
          "An autonomous robot makes its own decisions and acts without a human directly controlling each movement, while a teleoperated robot is directly controlled by a human, often from a distance. Many real world robots blend both approaches.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-a-robot",
            "easy": {
              "question": "What generally defines a robot?",
              "choices": [
                "A machine that senses, processes, and acts on its environment",
                "Any machine that looks like a human being",
                "A machine that can only ever display information",
                "A device that requires no electrical power whatsoever"
              ],
              "correct": 0,
              "explanation": "A robot senses its surroundings, processes that information, and takes physical action, regardless of its physical shape."
            },
            "hard": {
              "question": "Why is a simple wheeled platform that avoids obstacles still considered a robot?",
              "choices": [
                "It senses its environment and acts based on that information",
                "Only machines shaped like humans can be considered robots",
                "A robot must never take any physical action at all",
                "Wheeled platforms are incapable of sensing anything nearby"
              ],
              "correct": 0,
              "explanation": "Sensing obstacles and acting to avoid them fulfills the basic sense, process, and act definition of a robot."
            },
            "bonus": {
              "question": "Which of these is an example of a robot?",
              "choices": [
                "A robotic arm that picks and places items on a line",
                "A static poster hanging on a factory wall",
                "A plain wooden table with no electronics",
                "A book describing how machines work"
              ],
              "correct": 0,
              "explanation": "A robotic arm that senses and acts to pick and place items is a straightforward, practical example of a robot."
            }
          },
          {
            "id": "control-loops",
            "easy": {
              "question": "What does a robot's 'control loop' continuously do?",
              "choices": [
                "Compares its current state to its goal and adjusts",
                "Permanently shuts the robot down after one single action",
                "Displays a fixed image with no further behavior at all",
                "Deletes its own programming after each single movement"
              ],
              "correct": 0,
              "explanation": "A control loop repeatedly checks the current state against the goal, adjusting the robot's actions to close any gap."
            },
            "hard": {
              "question": "Why does a control loop need to run continuously rather than just once?",
              "choices": [
                "Conditions can change, so the robot must keep adjusting",
                "A single check is always sufficient for any robot task",
                "Control loops are only relevant to robots that never move",
                "Running continuously always wastes the robot's power for no reason"
              ],
              "correct": 0,
              "explanation": "Since real conditions can shift, a single check is not enough. Continuous adjustment keeps the robot on target."
            },
            "bonus": {
              "question": "Which situation shows a control loop working correctly?",
              "choices": [
                "A robot repeatedly adjusts its path to stay on course",
                "A robot performs one single action and then stops forever",
                "A robot ignores its sensors and moves randomly instead",
                "A robot with no goal or target to work toward"
              ],
              "correct": 0,
              "explanation": "Repeatedly adjusting its path to stay aligned with a goal is exactly what a functioning control loop looks like."
            }
          },
          {
            "id": "feedback-systems",
            "easy": {
              "question": "What does a 'feedback system' report back to a robot's controller?",
              "choices": [
                "The actual result of an action it just took",
                "A completely random, unrelated value each time",
                "The robot's original purchase price",
                "The manufacturer's name printed on its casing"
              ],
              "correct": 0,
              "explanation": "A feedback system reports the real outcome of an action, letting the controller compare it against what was intended."
            },
            "hard": {
              "question": "Why does a robot without feedback have no way to detect a failed movement?",
              "choices": [
                "It has no information about what actually happened after acting",
                "Feedback has no real connection to whether an action succeeded",
                "Every robot action always succeeds perfectly without exception",
                "Feedback only matters for robots that never take any action"
              ],
              "correct": 0,
              "explanation": "Without a way to observe the actual outcome, the robot simply has no information to detect that something went wrong."
            },
            "bonus": {
              "question": "Which scenario shows the value of a feedback system?",
              "choices": [
                "A robot arm detects its grip slipped and re-grasps the object",
                "A robot arm moves once and assumes success with no checking",
                "A robot with no sensors attached anywhere on its body",
                "A robot that has been completely powered off"
              ],
              "correct": 0,
              "explanation": "Detecting a slipped grip and correcting for it is a direct, practical demonstration of a feedback system at work."
            }
          },
          {
            "id": "degrees-of-freedom",
            "easy": {
              "question": "What do 'degrees of freedom' describe for a robot or joint?",
              "choices": [
                "The number of independent ways it can move",
                "The total number of sensors it has installed",
                "How much electricity it consumes per hour",
                "The physical weight of the robot in total"
              ],
              "correct": 0,
              "explanation": "Degrees of freedom count the independent directions or ways a joint or robot is able to move."
            },
            "hard": {
              "question": "Why does a human shoulder have more degrees of freedom than a simple hinge joint?",
              "choices": [
                "It can move independently in several different directions",
                "A hinge joint can move in more directions than a shoulder",
                "Degrees of freedom only ever apply to hinge joints",
                "A shoulder is physically unable to move in any direction"
              ],
              "correct": 0,
              "explanation": "A shoulder can rotate and swing in multiple independent directions, unlike a hinge joint limited to one simple motion."
            },
            "bonus": {
              "question": "Which of these has only one degree of freedom?",
              "choices": [
                "A simple door hinge that only swings open and closed",
                "A human shoulder capable of many different movements",
                "A ball joint that can rotate in every direction",
                "A robot arm with several independently moving joints"
              ],
              "correct": 0,
              "explanation": "A simple hinge that only swings in one direction is the classic example of a single degree of freedom."
            }
          },
          {
            "id": "autonomous-vs-teleoperated",
            "easy": {
              "question": "What is the basic difference between an autonomous robot and a teleoperated one?",
              "choices": [
                "An autonomous robot decides for itself, a teleoperated one is human controlled",
                "Both terms describe the exact same kind of robot control",
                "A teleoperated robot always makes its own decisions independently",
                "Autonomous robots always require a human controlling every movement"
              ],
              "correct": 0,
              "explanation": "An autonomous robot acts on its own decisions, while a teleoperated robot is directly guided by a human operator."
            },
            "hard": {
              "question": "Why might a bomb disposal robot be teleoperated rather than fully autonomous?",
              "choices": [
                "A human can make careful, high stakes decisions in real time",
                "Teleoperated robots are physically incapable of any movement",
                "Autonomous robots are always safer for every possible situation",
                "Teleoperation removes the need for any robot at all"
              ],
              "correct": 0,
              "explanation": "For situations demanding careful, high stakes judgment, having a human directly guide the robot can be the safer choice."
            },
            "bonus": {
              "question": "Which of these describes an autonomous robot?",
              "choices": [
                "A robot vacuum that navigates and cleans without direct commands",
                "A drone flown manually by a human operator's controller",
                "A robotic arm moved directly by a person's remote joystick",
                "A machine with no sensors making any of its own decisions"
              ],
              "correct": 0,
              "explanation": "A robot vacuum navigating and cleaning entirely on its own is a everyday example of autonomous robot behavior."
            }
          }
        ]
      },
      {
        "id": "hardware-semiconductors",
        "title": "Semiconductors & Chip Manufacturing",
        "icon": "\ud83d\udd2c",
        "intro": [
          "This lesson covers semiconductors and chip manufacturing, the materials science behind every computer chip. By the end, you will understand what a semiconductor is, what doping does to one, what Moore's law describes, the basics of chip fabrication, and what transistor scaling means.",
          "A semiconductor is a material that can conduct electricity under some conditions but not others, sitting between a conductor and an insulator. Silicon is the most common semiconductor material used in computer chips.",
          "Doping adds tiny amounts of other elements into a semiconductor to deliberately change how it conducts electricity. This precise control is what allows engineers to build the tiny switches that make up a modern chip.",
          "Moore's law is the long observed trend that the number of transistors on a chip roughly doubles every couple of years. This trend drove decades of rapid improvement in computing power, though it has become harder to sustain.",
          "Chip fabrication is the extremely precise manufacturing process that builds a chip layer by layer on a thin slice of silicon called a wafer. It happens in an ultra clean facility, since even a speck of dust can ruin microscopic circuitry.",
          "Transistor scaling refers to making each individual transistor smaller, which lets more of them fit onto the same size chip. Smaller transistors can also switch faster and use less power, though shrinking them further keeps getting more difficult.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-a-semiconductor",
            "easy": {
              "question": "What is a 'semiconductor'?",
              "choices": [
                "A material that conducts electricity under some conditions only",
                "A material that always conducts electricity perfectly",
                "A material that never conducts any electricity at all",
                "A material used only for building physical cables"
              ],
              "correct": 0,
              "explanation": "A semiconductor sits between a full conductor and an insulator, conducting electricity only under certain conditions."
            },
            "hard": {
              "question": "Why is silicon the most common material used to build computer chips?",
              "choices": [
                "Its semiconductor properties can be finely and reliably controlled",
                "Silicon always conducts electricity exactly like a metal wire",
                "Silicon is incapable of conducting any electricity whatsoever",
                "Chips are never actually built using any semiconductor material"
              ],
              "correct": 0,
              "explanation": "Silicon's semiconductor behavior can be precisely controlled, which makes it ideal for building reliable, tiny circuits."
            },
            "bonus": {
              "question": "Which of these best describes a semiconductor's behavior?",
              "choices": [
                "It conducts electricity under some conditions, but not others",
                "It behaves identically to a plain metal wire at all times",
                "It permanently blocks all electrical current under every condition",
                "It generates electricity rather than conducting any current"
              ],
              "correct": 0,
              "explanation": "Conditional conductivity, behaving differently depending on the circumstances, is the defining trait of a semiconductor."
            }
          },
          {
            "id": "doping-basics",
            "easy": {
              "question": "What does 'doping' a semiconductor generally do?",
              "choices": [
                "Adds tiny amounts of other elements to change its conductivity",
                "Physically melts the semiconductor into a liquid form",
                "Removes all electrical properties from the material entirely",
                "Coats the semiconductor in a layer of paint"
              ],
              "correct": 0,
              "explanation": "Doping introduces small amounts of another element to precisely adjust how the semiconductor conducts electricity."
            },
            "hard": {
              "question": "Why is precise doping essential for building the tiny switches inside a modern chip?",
              "choices": [
                "It allows engineers to control conductivity with fine precision",
                "Doping has no real effect on a semiconductor's behavior",
                "Chips are built entirely without any semiconductor material",
                "Doping permanently destroys a semiconductor's usefulness"
              ],
              "correct": 0,
              "explanation": "The fine control doping provides over conductivity is exactly what allows building the tiny, reliable switches inside a chip."
            },
            "bonus": {
              "question": "Which of these describes the purpose of doping?",
              "choices": [
                "Precisely adjusting how a semiconductor conducts electricity",
                "Physically gluing two separate chips together permanently",
                "Cooling down an overheating chip during operation",
                "Displaying an image on a chip's built in screen"
              ],
              "correct": 0,
              "explanation": "Precisely adjusting conductivity is the specific purpose doping serves in semiconductor manufacturing."
            }
          },
          {
            "id": "moores-law",
            "easy": {
              "question": "What does Moore's law generally describe?",
              "choices": [
                "Transistor counts on a chip roughly doubling every couple of years",
                "Computer prices doubling every single year without exception",
                "Chips becoming physically larger every year without limit",
                "The number of chip factories doubling every decade"
              ],
              "correct": 0,
              "explanation": "Moore's law describes the historical trend of transistor density on a chip roughly doubling every couple of years."
            },
            "hard": {
              "question": "Why did Moore's law drive decades of rapid improvement in computing power?",
              "choices": [
                "More transistors packed in generally means more processing capability",
                "Moore's law describes a trend having nothing to do with transistors",
                "Transistor count has no real connection to a chip's performance",
                "Fewer transistors always produce a more powerful computer chip"
              ],
              "correct": 0,
              "explanation": "Packing in more transistors generally enabled more processing capability, fueling rapid gains in computing power over time."
            },
            "bonus": {
              "question": "Which situation reflects Moore's law in practice?",
              "choices": [
                "A newer chip fitting significantly more transistors in the same space",
                "A chip that has fewer transistors than one from a decade earlier",
                "A chip factory that has produced zero chips in its lifetime",
                "A computer that has never been upgraded in any way"
              ],
              "correct": 0,
              "explanation": "Fitting significantly more transistors into roughly the same space over time is exactly the pattern Moore's law describes."
            }
          },
          {
            "id": "chip-fabrication-basics",
            "easy": {
              "question": "What is chip fabrication?",
              "choices": [
                "The precise manufacturing process that builds a chip layer by layer",
                "The process of physically shipping finished chips to a store",
                "The process of writing software that will run on a chip",
                "The process of recycling old, broken computer chips"
              ],
              "correct": 0,
              "explanation": "Chip fabrication is the extremely precise, layer by layer manufacturing process used to build a working chip."
            },
            "hard": {
              "question": "Why does chip fabrication happen in an ultra clean facility?",
              "choices": [
                "Even a speck of dust can ruin microscopic circuitry",
                "Clean facilities have no real connection to chip quality",
                "Dust always improves how reliably a chip performs",
                "Fabrication facilities are cleaned only for appearance, not function"
              ],
              "correct": 0,
              "explanation": "Because the circuitry is so microscopically small, even tiny contaminants like dust can ruin an entire chip during fabrication."
            },
            "bonus": {
              "question": "Which of these is a basic part of chip fabrication?",
              "choices": [
                "Building circuitry layer by layer on a thin silicon wafer",
                "Painting a chip's outer casing a specific color",
                "Shipping a finished chip in a cardboard box",
                "Writing the software that will eventually run on the chip"
              ],
              "correct": 0,
              "explanation": "Building up circuitry layer by layer on a silicon wafer is the core physical process of chip fabrication."
            }
          },
          {
            "id": "transistor-scaling",
            "easy": {
              "question": "What does 'transistor scaling' generally refer to?",
              "choices": [
                "Making each individual transistor smaller over time",
                "Making a chip physically heavier with each new generation",
                "Increasing the price of chips at a steady rate",
                "Removing transistors from a chip entirely over time"
              ],
              "correct": 0,
              "explanation": "Transistor scaling describes the ongoing effort to shrink each individual transistor to a smaller size."
            },
            "hard": {
              "question": "Why does shrinking transistors typically let a chip switch faster and use less power?",
              "choices": [
                "Smaller transistors generally require less energy to switch states",
                "Smaller transistors always require significantly more power to operate",
                "Transistor size has no real connection to switching speed",
                "Larger transistors always switch states faster than smaller ones"
              ],
              "correct": 0,
              "explanation": "Reducing a transistor's size generally reduces the energy needed to switch it, improving both speed and efficiency."
            },
            "bonus": {
              "question": "Which challenge is associated with continued transistor scaling?",
              "choices": [
                "Shrinking transistors further keeps becoming physically harder to do",
                "Transistor scaling has become dramatically easier every single year",
                "Transistors can be shrunk with absolutely no physical limit",
                "Scaling transistors down has no effect on chip performance"
              ],
              "correct": 0,
              "explanation": "As transistors approach physical limits, continuing to shrink them further has become an increasingly difficult engineering challenge."
            }
          }
        ]
      },
      {
        "id": "hardware-power-safety",
        "title": "Power Supplies & Electrical Safety",
        "icon": "\ud83d\udee1\ufe0f",
        "intro": [
          "This lesson covers power supplies and electrical safety, the practical concerns behind safely powering electronics. By the end, you will understand what a power supply unit does, what grounding is for, what surge protection does, general electrical safety practices, and what ESD precautions protect against.",
          "A power supply unit converts the electricity from a wall outlet into the specific voltages a computer's components actually need. Choosing one with enough capacity matters, since an underpowered supply can cause instability.",
          "Grounding gives excess electrical current a safe path to travel, away from people and sensitive components. Without proper grounding, a fault could send dangerous current somewhere it should never go.",
          "Surge protection guards equipment against a sudden, brief spike in voltage, like one caused by a lightning strike or a power grid disturbance. A surge protector absorbs or redirects that excess voltage before it can damage connected devices.",
          "Good electrical safety practices include things like not overloading an outlet, keeping liquids away from powered equipment, and unplugging devices before working inside them. These habits reduce the risk of shock, fire, or damaged hardware.",
          "Electrostatic discharge, or ESD, is a sudden static electricity spark that can silently damage sensitive electronic components. Precautions like grounding straps and anti static mats protect delicate chips during handling.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "psu-basics",
            "easy": {
              "question": "What does a power supply unit, or PSU, do?",
              "choices": [
                "Converts wall outlet electricity into the voltages components need",
                "Permanently stores files like a computer's hard drive",
                "Displays images directly on a computer's monitor",
                "Connects a computer to a wireless internet network"
              ],
              "correct": 0,
              "explanation": "A PSU converts the electricity from a wall outlet into the specific, steady voltages a computer's parts require."
            },
            "hard": {
              "question": "Why might an underpowered PSU cause a computer to behave unstably?",
              "choices": [
                "It may fail to reliably supply enough power under heavy load",
                "An underpowered PSU always makes a computer run faster",
                "PSU capacity has no real connection to system stability",
                "A weaker PSU always improves a computer's overall reliability"
              ],
              "correct": 0,
              "explanation": "If a PSU cannot reliably meet the system's power demands, components may not receive stable power, causing instability."
            },
            "bonus": {
              "question": "Which situation shows why PSU capacity matters?",
              "choices": [
                "A high performance system needs enough power under heavy load",
                "A computer that is completely powered off and unplugged",
                "A monitor displaying a single, unchanging static image",
                "A keyboard that requires no power to function at all"
              ],
              "correct": 0,
              "explanation": "A demanding, high performance system pulling significant power is exactly where adequate PSU capacity becomes essential."
            }
          },
          {
            "id": "grounding",
            "easy": {
              "question": "What is the basic purpose of electrical grounding?",
              "choices": [
                "Giving excess current a safe path away from people and devices",
                "Increasing the voltage supplied to a device on purpose",
                "Storing extra electricity for later use in a battery",
                "Displaying a warning message on a computer's screen"
              ],
              "correct": 0,
              "explanation": "Grounding provides a safe route for excess or fault current to travel, protecting both people and equipment."
            },
            "hard": {
              "question": "Why can improper grounding create a dangerous situation during an electrical fault?",
              "choices": [
                "Fault current could travel somewhere unsafe instead of a safe path",
                "Grounding has no real effect on where electrical current travels",
                "Faults never actually produce any dangerous electrical current",
                "Proper grounding always increases the risk of an electrical shock"
              ],
              "correct": 0,
              "explanation": "Without a safe path to follow, fault current could travel through an unintended and potentially dangerous route instead."
            },
            "bonus": {
              "question": "Which of these reflects good electrical grounding practice?",
              "choices": [
                "Connecting equipment so fault current has a safe path to follow",
                "Disconnecting every ground wire to simplify a device's wiring",
                "Ignoring grounding entirely since it serves no functional purpose",
                "Removing safety grounding to increase a device's overall speed"
              ],
              "correct": 0,
              "explanation": "Ensuring a safe path exists for fault current is precisely the goal that proper grounding is meant to achieve."
            }
          },
          {
            "id": "surge-protection",
            "easy": {
              "question": "What does a surge protector guard against?",
              "choices": [
                "A sudden, brief spike in electrical voltage",
                "A gradual decrease in a device's storage space",
                "A slow decline in a monitor's brightness over time",
                "A steady, unchanging supply of normal voltage"
              ],
              "correct": 0,
              "explanation": "A surge protector defends connected equipment against sudden voltage spikes that could otherwise cause damage."
            },
            "hard": {
              "question": "Why might a lightning strike near a power line create a risk for connected electronics?",
              "choices": [
                "It can send a sudden, damaging voltage spike through the wiring",
                "Lightning strikes always have zero effect on electrical wiring",
                "Power lines are completely immune to any outside electrical disturbance",
                "Lightning only ever affects devices that are unplugged and off"
              ],
              "correct": 0,
              "explanation": "A nearby lightning strike can induce a sudden voltage spike that travels through wiring into connected devices."
            },
            "bonus": {
              "question": "Which situation shows a surge protector doing its job?",
              "choices": [
                "Absorbing a brief voltage spike before it reaches connected devices",
                "Allowing a dangerous voltage spike straight through to a computer",
                "Generating extra voltage and sending it into connected devices",
                "Permanently disconnecting all power regardless of any spike"
              ],
              "correct": 0,
              "explanation": "Absorbing or redirecting a sudden spike before it reaches connected equipment is exactly what a surge protector is built to do."
            }
          },
          {
            "id": "electrical-safety-practices",
            "easy": {
              "question": "Which of these is a basic electrical safety practice?",
              "choices": [
                "Unplugging a device before working inside its case",
                "Keeping liquids as close to powered equipment as possible",
                "Overloading a single outlet with as many devices as it holds",
                "Working on live wiring without ever disconnecting the power"
              ],
              "correct": 0,
              "explanation": "Unplugging equipment before working inside it is a fundamental step for avoiding electric shock while making repairs."
            },
            "hard": {
              "question": "Why is overloading a single outlet with too many devices considered risky?",
              "choices": [
                "It can draw more current than the wiring is rated to handle safely",
                "Outlets are always rated to handle an unlimited number of devices",
                "Overloading an outlet always improves the safety of a circuit",
                "Wiring is never affected by how much current flows through it"
              ],
              "correct": 0,
              "explanation": "Drawing more current than the wiring can safely handle raises the risk of overheating or an electrical fire."
            },
            "bonus": {
              "question": "Which situation reflects poor electrical safety practice?",
              "choices": [
                "Working inside a device's case while it is still plugged in",
                "Unplugging a device before opening its case to work inside",
                "Keeping liquids safely away from powered electronics nearby",
                "Avoiding overloading a single outlet with too many devices"
              ],
              "correct": 0,
              "explanation": "Working inside a live, still plugged in device is a clear example of unsafe electrical practice."
            }
          },
          {
            "id": "esd-precautions",
            "easy": {
              "question": "What is 'ESD', or electrostatic discharge?",
              "choices": [
                "A sudden static electricity spark that can damage components",
                "A planned, controlled electrical signal sent through a circuit",
                "A type of software error inside a computer program",
                "A scheduled maintenance procedure performed on hardware"
              ],
              "correct": 0,
              "explanation": "ESD is a sudden discharge of built up static electricity, which can silently damage sensitive electronic components."
            },
            "hard": {
              "question": "Why might a technician wear a grounding strap while handling sensitive computer components?",
              "choices": [
                "It safely discharges static electricity before it can damage a part",
                "Grounding straps are only used to charge a device's battery",
                "Static electricity has no real effect on electronic components",
                "A grounding strap increases the risk of damaging a component"
              ],
              "correct": 0,
              "explanation": "A grounding strap safely channels away static buildup, preventing a damaging discharge from reaching a sensitive component."
            },
            "bonus": {
              "question": "Which situation shows good ESD precaution being followed?",
              "choices": [
                "Using an anti static mat while handling a sensitive circuit board",
                "Rubbing a component against carpet before installing it",
                "Ignoring static buildup while handling delicate electronics",
                "Removing all grounding equipment before handling a chip"
              ],
              "correct": 0,
              "explanation": "Using an anti static mat while handling delicate hardware is a direct, practical example of a proper ESD precaution."
            }
          }
        ]
      },
      {
        "id": "hardware-wireless-protocols",
        "title": "Wireless Communication Protocols",
        "icon": "\ud83d\udce1",
        "intro": [
          "This lesson covers wireless communication protocols, the different standards devices use to talk to each other without wires. By the end, you will understand the basics of Bluetooth, what Zigbee and LoRa are used for, what NFC does, the basics of cellular networks, and how to think about choosing between wireless protocols.",
          "Bluetooth is designed for short range connections between nearby devices, like a phone and a pair of wireless earbuds. It trades range for low power use and simplicity, working well within a room.",
          "Zigbee and LoRa are wireless protocols built for low power devices sending small amounts of data, like smart home sensors. Zigbee favors short range mesh networks, while LoRa can reach much farther at an even lower data rate.",
          "NFC, or near field communication, only works across a very short distance, often just a few centimeters. This makes it well suited to secure taps, like a contactless payment or unlocking a hotel room door.",
          "Cellular networks let a device connect to the internet over long distances by using towers spread across a wide area. This lets a phone stay connected to the internet while moving between locations, unlike Wi-Fi.",
          "Choosing a wireless protocol usually comes down to range, power consumption, and how much data needs to move. A battery powered sensor sending tiny updates has very different needs than a phone streaming video.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "bluetooth-basics",
            "easy": {
              "question": "What is Bluetooth typically designed for?",
              "choices": [
                "Short range connections between nearby devices",
                "Connecting a phone to a cell tower miles away",
                "Sending data across an entire country",
                "Permanently storing files on a hard drive"
              ],
              "correct": 0,
              "explanation": "Bluetooth is built for short range wireless connections between devices that are physically near each other."
            },
            "hard": {
              "question": "Why might wireless earbuds use Bluetooth instead of a longer range wireless protocol?",
              "choices": [
                "Short range use fits low power, simple, nearby connections well",
                "Bluetooth is designed only for connections spanning entire cities",
                "Earbuds require a wired connection and cannot use Bluetooth",
                "Longer range protocols always use less power than Bluetooth"
              ],
              "correct": 0,
              "explanation": "Since earbuds only need to connect to a nearby phone, Bluetooth's short range, low power design fits perfectly."
            },
            "bonus": {
              "question": "Which of these is a typical use case for Bluetooth?",
              "choices": [
                "Connecting a phone to nearby wireless headphones",
                "Connecting a phone to a distant cell tower",
                "Sending a satellite signal across the globe",
                "Storing a file permanently on a hard drive"
              ],
              "correct": 0,
              "explanation": "Connecting a phone to nearby headphones is a classic, everyday example of Bluetooth's short range use case."
            }
          },
          {
            "id": "zigbee-and-lora",
            "easy": {
              "question": "What are Zigbee and LoRa generally designed for?",
              "choices": [
                "Low power devices sending small amounts of data",
                "Streaming high definition video across long distances",
                "Charging a device's battery wirelessly",
                "Displaying images directly on a device's screen"
              ],
              "correct": 0,
              "explanation": "Zigbee and LoRa are built for low power devices, like sensors, that only need to send small bits of data."
            },
            "hard": {
              "question": "Why might LoRa be chosen over Zigbee for sensors spread across a large farm?",
              "choices": [
                "LoRa can reach much farther, even at a lower data rate",
                "Zigbee always covers greater distances than LoRa in every case",
                "LoRa is only usable within a single small room",
                "Zigbee and LoRa always cover the exact same range"
              ],
              "correct": 0,
              "explanation": "LoRa trades data rate for significantly longer range, which suits sensors spread far apart across a large area."
            },
            "bonus": {
              "question": "Which situation fits a low power protocol like Zigbee well?",
              "choices": [
                "A battery powered smart home sensor sending occasional updates",
                "A computer streaming a high resolution video continuously",
                "A gaming console requiring extremely low latency",
                "A server transferring large files between data centers"
              ],
              "correct": 0,
              "explanation": "An occasional, small update from a battery powered sensor is exactly the light workload Zigbee is designed to support."
            }
          },
          {
            "id": "nfc-basics",
            "easy": {
              "question": "What is a key trait of NFC, or near field communication?",
              "choices": [
                "It only works across a very short distance",
                "It can connect devices from across an entire city",
                "It requires no power source of any kind",
                "It is only used for streaming video content"
              ],
              "correct": 0,
              "explanation": "NFC works only across a very short range, often just a few centimeters, by design."
            },
            "hard": {
              "question": "Why is NFC's very short range actually useful for something like contactless payment?",
              "choices": [
                "It requires an intentional, deliberate tap to complete the connection",
                "Short range makes contactless payment completely impossible to use",
                "NFC's range has no real connection to payment security",
                "A longer range would always make payments more secure"
              ],
              "correct": 0,
              "explanation": "Requiring a close, deliberate tap helps ensure the connection is intentional, which supports secure, short interactions like payment."
            },
            "bonus": {
              "question": "Which of these is a typical use for NFC?",
              "choices": [
                "Tapping a phone against a reader to make a payment",
                "Streaming a movie across a home Wi-Fi network",
                "Connecting a phone to a cell tower miles away",
                "Sending a large file between two distant computers"
              ],
              "correct": 0,
              "explanation": "Tapping to make a payment is a classic, practical example of NFC's short range, intentional connection use case."
            }
          },
          {
            "id": "cellular-basics",
            "easy": {
              "question": "How do cellular networks generally let a device connect to the internet?",
              "choices": [
                "Using towers spread across a wide area",
                "Using a single very short range wireless signal",
                "Using a physical cable plugged directly into the device",
                "Using no signal or connection of any kind"
              ],
              "correct": 0,
              "explanation": "Cellular networks rely on towers distributed across an area, letting devices connect to the internet over long distances."
            },
            "hard": {
              "question": "Why can a phone stay connected to the internet while moving between locations using cellular data?",
              "choices": [
                "It can hand off between different nearby towers as it moves",
                "Cellular towers only ever work within a single fixed room",
                "Cellular data requires the phone to remain completely still",
                "Wi-Fi always covers a wider area than cellular networks"
              ],
              "correct": 0,
              "explanation": "As a phone moves, it can hand its connection off between towers, maintaining coverage over a much wider area."
            },
            "bonus": {
              "question": "Which situation relies on a cellular connection rather than Wi-Fi?",
              "choices": [
                "A phone browsing the internet while driving through a city",
                "A laptop connected to a home router in the living room",
                "A smart TV connected to a home Wi-Fi network",
                "A desktop computer plugged directly into an Ethernet cable"
              ],
              "correct": 0,
              "explanation": "Staying connected while driving through a wide area is exactly the scenario cellular networks are built to support."
            }
          },
          {
            "id": "choosing-a-wireless-protocol",
            "easy": {
              "question": "What are the main factors to weigh when choosing a wireless protocol?",
              "choices": [
                "Range, power consumption, and how much data needs to move",
                "Only the color of the device using the protocol",
                "Only how expensive the device's case is to manufacture",
                "Only the number of employees at the manufacturer"
              ],
              "correct": 0,
              "explanation": "Choosing a wireless protocol generally comes down to balancing range, power use, and data volume needs."
            },
            "hard": {
              "question": "Why might a streaming video device and a battery powered sensor need very different wireless protocols?",
              "choices": [
                "Their range, power, and data needs are completely different",
                "Every wireless device always has identical requirements",
                "Video streaming and sensor data require the exact same bandwidth",
                "Battery powered devices always need the highest possible data rate"
              ],
              "correct": 0,
              "explanation": "A video device needs high data throughput, while a sensor prioritizes low power, making their ideal protocols quite different."
            },
            "bonus": {
              "question": "Which protocol would best fit a battery powered sensor needing long range and minimal data?",
              "choices": [
                "LoRa, a long range low power protocol",
                "A high bandwidth video streaming protocol",
                "A short range NFC connection",
                "A wired Ethernet cable"
              ],
              "correct": 0,
              "explanation": "LoRa's long range at a low data rate and low power draw makes it well suited to this exact kind of sensor."
            }
          }
        ]
      },
      {
        "id": "hardware-3d-printing",
        "title": "3D Printing & Fabrication",
        "icon": "\ud83d\udda8\ufe0f",
        "intro": [
          "This lesson covers 3D printing and fabrication, the tools used to turn a digital design into a physical object. By the end, you will understand the basics of FDM printing, common print materials, the basics of CAD, why 3D printing helps with prototyping, and what print tolerances are.",
          "FDM, or fused deposition modeling, is a common 3D printing method that builds an object by melting plastic filament and depositing it layer by layer. It is affordable and widely used for hobbyist and prototyping projects.",
          "Print materials, like PLA and ABS, differ in strength, flexibility, and how they respond to heat. Choosing the right material depends on what the finished object actually needs to do.",
          "CAD, or computer aided design, is software used to create a precise digital model of an object before it is ever printed. That digital file is what a 3D printer actually reads to know what shape to build.",
          "3D printing helps with prototyping because it can turn a digital design into a physical object quickly and cheaply, without needing custom tooling. This lets a designer test and refine an idea long before committing to mass production.",
          "Print tolerances describe how much a printed part's actual dimensions can vary from its exact intended design. Tighter tolerances matter when parts need to fit together precisely, like gears or connectors.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "fdm-printing-basics",
            "easy": {
              "question": "What does FDM 3D printing generally do?",
              "choices": [
                "Melts plastic filament and deposits it layer by layer",
                "Carves an object out of a solid block of metal",
                "Prints a two dimensional image onto paper",
                "Assembles pre made parts using only glue"
              ],
              "correct": 0,
              "explanation": "FDM printing builds an object by melting plastic filament and depositing it in successive layers to form the shape."
            },
            "hard": {
              "question": "Why is FDM printing popular for hobbyists and prototyping projects?",
              "choices": [
                "It is relatively affordable and widely accessible",
                "FDM printers are only available to large corporations",
                "FDM printing always costs more than traditional manufacturing",
                "FDM requires no digital design file to operate at all"
              ],
              "correct": 0,
              "explanation": "Its relatively low cost and wide availability make FDM printing especially popular among hobbyists and for prototyping."
            },
            "bonus": {
              "question": "Which of these best describes how FDM printing builds an object?",
              "choices": [
                "Layer by layer, from melted plastic filament",
                "All at once, from a single solid block of material",
                "By printing a flat image onto a sheet of paper",
                "By assembling pre made parts with screws and glue"
              ],
              "correct": 0,
              "explanation": "Building an object layer by layer from melted filament is the defining process behind FDM 3D printing."
            }
          },
          {
            "id": "print-materials",
            "easy": {
              "question": "Why do 3D printing materials like PLA and ABS matter for a finished object?",
              "choices": [
                "They differ in strength, flexibility, and heat resistance",
                "All 3D printing materials behave in exactly the same way",
                "Materials only affect the printed object's color, nothing else",
                "Print material choice has no effect on a finished part"
              ],
              "correct": 0,
              "explanation": "Different materials vary in strength, flexibility, and thermal properties, which directly affects how a finished part performs."
            },
            "hard": {
              "question": "Why might an outdoor part need a more heat resistant material than an indoor decorative item?",
              "choices": [
                "Outdoor conditions can expose it to more heat and sunlight",
                "Heat resistance never matters for any 3D printed object",
                "Indoor items are always exposed to more heat than outdoor ones",
                "Material choice has no connection to where an object is used"
              ],
              "correct": 0,
              "explanation": "An outdoor part faces more heat and sun exposure, making a heat resistant material more important than for an indoor item."
            },
            "bonus": {
              "question": "Which situation shows print material choice mattering?",
              "choices": [
                "Choosing a flexible material for a part that needs to bend",
                "Choosing any material at random with no consideration at all",
                "Assuming every material performs identically under stress",
                "Ignoring how an object will actually be used"
              ],
              "correct": 0,
              "explanation": "Deliberately choosing a flexible material for a part that must bend is a direct example of thoughtful material selection."
            }
          },
          {
            "id": "cad-basics",
            "easy": {
              "question": "What is CAD, or computer aided design, used for?",
              "choices": [
                "Creating a precise digital model before it is printed",
                "Physically printing an object without any design file",
                "Cooling down a 3D printer during a long print",
                "Measuring the temperature of a print in progress"
              ],
              "correct": 0,
              "explanation": "CAD software is used to design a precise digital model of an object before it gets sent to a printer."
            },
            "hard": {
              "question": "Why does a 3D printer need a CAD file before it can print anything?",
              "choices": [
                "The file tells the printer exactly what shape to build",
                "3D printers can print objects with no digital file at all",
                "CAD files are only used after an object has already printed",
                "The printer decides the shape randomly with no input file"
              ],
              "correct": 0,
              "explanation": "The CAD file provides the precise shape information the printer needs in order to build the object correctly."
            },
            "bonus": {
              "question": "Which of these is a typical step before 3D printing an object?",
              "choices": [
                "Creating a digital model of it using CAD software",
                "Printing the object first, then designing it afterward",
                "Melting the filament with no design file involved at all",
                "Skipping the design process entirely for every print"
              ],
              "correct": 0,
              "explanation": "Creating the digital model in CAD software is a standard, necessary step before sending a design to a 3D printer."
            }
          },
          {
            "id": "prototyping-with-3d-printing",
            "easy": {
              "question": "Why is 3D printing especially useful for prototyping a new product idea?",
              "choices": [
                "It can turn a design into a physical object quickly and cheaply",
                "It always costs more than mass producing the final product",
                "Prototyping requires custom tooling that only factories can provide",
                "3D printing cannot produce any physical object at all"
              ],
              "correct": 0,
              "explanation": "Quickly and cheaply producing a physical version of a design, without custom tooling, makes 3D printing ideal for prototyping."
            },
            "hard": {
              "question": "Why might a designer test several 3D printed versions before committing to mass production?",
              "choices": [
                "It lets them refine the design before an expensive commitment",
                "Testing multiple versions always costs more than skipping straight to production",
                "Mass production never requires any testing or refinement beforehand",
                "3D printed prototypes are always identical to a mass produced part"
              ],
              "correct": 0,
              "explanation": "Testing and refining cheap prototypes first helps catch design problems before an expensive mass production commitment."
            },
            "bonus": {
              "question": "Which situation shows 3D printing being used effectively for prototyping?",
              "choices": [
                "Quickly printing several design versions to compare and refine",
                "Mass producing ten thousand units without testing a single prototype",
                "Skipping the design phase and printing nothing at all",
                "Assuming the very first design will be perfect with no testing"
              ],
              "correct": 0,
              "explanation": "Quickly printing and comparing several versions is exactly the iterative process 3D printing supports well for prototyping."
            }
          },
          {
            "id": "print-tolerances",
            "easy": {
              "question": "What do 'print tolerances' describe for a 3D printed part?",
              "choices": [
                "How much its actual dimensions can vary from the intended design",
                "How many colors a single print can display at once",
                "How long a print takes to finish printing",
                "How much the printer itself weighs in total"
              ],
              "correct": 0,
              "explanation": "Print tolerances describe the allowable variation between a part's actual dimensions and its intended design."
            },
            "hard": {
              "question": "Why do tight tolerances matter more for interlocking gears than for a simple decorative item?",
              "choices": [
                "Gears need to fit together precisely to function correctly",
                "Tolerances have no real effect on how parts fit together",
                "Decorative items always require tighter tolerances than gears",
                "Interlocking parts never need to fit together precisely"
              ],
              "correct": 0,
              "explanation": "Gears rely on precise fit to mesh and function correctly, making tight tolerances far more important than for a purely decorative piece."
            },
            "bonus": {
              "question": "Which situation shows why print tolerances matter?",
              "choices": [
                "Two printed parts need to snap together with a precise fit",
                "A single printed part with no other parts to fit against",
                "A decorative object with no functional requirements at all",
                "A part that will never be combined with anything else"
              ],
              "correct": 0,
              "explanation": "Needing two parts to snap together precisely is exactly the situation where print tolerances become genuinely important."
            }
          }
        ]
      },
      {
        "id": "hardware-signal-processing",
        "title": "Signal Processing Basics",
        "icon": "\ud83d\udcca",
        "intro": [
          "This lesson covers signal processing, the techniques used to clean up and make sense of real world electrical signals. By the end, you will understand what a signal is, what sampling rate means, what a filter does, how noise reduction works, and the basic intuition behind Fourier analysis.",
          "A signal is any measurable quantity that carries information over time, like sound picked up by a microphone or light detected by a sensor. Signal processing works with these measurements to extract something useful from them.",
          "Sampling rate describes how many times per second a continuous signal is measured and converted into digital values. A higher sampling rate captures more detail, but also produces more data to store and process.",
          "A filter selectively lets certain parts of a signal through while blocking others, like a low pass filter that removes rapid, high frequency noise. Filters help isolate the meaningful part of a signal from everything else mixed in with it.",
          "Noise reduction techniques work to separate an unwanted, random signal component from the meaningful data underneath it. Averaging multiple readings together is one simple, common way to reduce the effect of random noise.",
          "Fourier analysis breaks a complex signal down into a combination of simple, individual frequencies. This reveals which frequencies are actually present in a signal, which is useful for isolating specific important components.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-a-signal",
            "easy": {
              "question": "What is a 'signal', in the context of signal processing?",
              "choices": [
                "Any measurable quantity that carries information over time",
                "A physical cable connecting two separate computers",
                "A single fixed number that never actually changes",
                "A type of computer virus that corrupts files"
              ],
              "correct": 0,
              "explanation": "A signal is a measurable quantity, like sound or light, that carries information as it changes over time."
            },
            "hard": {
              "question": "Why is sound picked up by a microphone considered a signal?",
              "choices": [
                "It carries information about volume and pitch changing over time",
                "Sound never actually changes over any period of time",
                "Microphones only detect information that never carries any meaning",
                "Signals must always be visual rather than audible in nature"
              ],
              "correct": 0,
              "explanation": "Sound varies over time in ways that carry meaningful information, which is exactly what makes it a signal."
            },
            "bonus": {
              "question": "Which of these is an example of a signal?",
              "choices": [
                "Light intensity detected by a sensor over time",
                "A fixed number written once on a sheet of paper",
                "The name of a company printed on a device",
                "A single unchanging color displayed on a screen"
              ],
              "correct": 0,
              "explanation": "Light intensity measured as it changes over time carries information, making it a clear example of a signal."
            }
          },
          {
            "id": "sampling-rate",
            "easy": {
              "question": "What does 'sampling rate' describe?",
              "choices": [
                "How many times per second a signal is measured",
                "How loud a signal is at its peak volume",
                "How much a device weighs in total",
                "How many wires connect a sensor to a computer"
              ],
              "correct": 0,
              "explanation": "Sampling rate measures how frequently, per second, a continuous signal is captured and converted into digital values."
            },
            "hard": {
              "question": "Why does a higher sampling rate generally capture more detail from a signal?",
              "choices": [
                "It takes more frequent measurements, catching finer changes",
                "A higher sampling rate always ignores rapid changes in a signal",
                "Sampling rate has no real connection to the level of captured detail",
                "Fewer measurements always capture more detail than more measurements"
              ],
              "correct": 0,
              "explanation": "Measuring more frequently means catching finer, faster changes in the signal that a slower rate might miss entirely."
            },
            "bonus": {
              "question": "Which tradeoff comes with using a higher sampling rate?",
              "choices": [
                "It produces more data that needs to be stored and processed",
                "Higher sampling rates always produce dramatically less data overall",
                "There is no meaningful tradeoff of any kind involved",
                "A higher rate always makes the signal completely disappear"
              ],
              "correct": 0,
              "explanation": "Capturing more frequent measurements naturally produces more data, which needs more storage and processing capacity."
            }
          },
          {
            "id": "filters-basics",
            "easy": {
              "question": "What does a filter generally do to a signal?",
              "choices": [
                "Lets certain parts through while blocking others",
                "Permanently deletes the entire signal with no result",
                "Increases every part of the signal equally",
                "Converts the signal into a spoken audio message"
              ],
              "correct": 0,
              "explanation": "A filter selectively passes some parts of a signal through while blocking or reducing other unwanted parts."
            },
            "hard": {
              "question": "Why might a low pass filter be used to remove rapid, high frequency noise from a signal?",
              "choices": [
                "It lets slower changes through while blocking the fast ones",
                "Low pass filters only ever block slow, low frequency changes",
                "Filters have no real effect on any part of a signal",
                "High frequency noise cannot be filtered out of any signal"
              ],
              "correct": 0,
              "explanation": "A low pass filter is specifically designed to allow slower variations through while blocking rapid, high frequency components."
            },
            "bonus": {
              "question": "Which situation shows a filter being used effectively?",
              "choices": [
                "Removing high pitched noise while keeping a voice signal clear",
                "Deleting an entire recording with no signal remaining at all",
                "Amplifying noise while removing the meaningful part of a signal",
                "Ignoring a signal entirely with no processing applied"
              ],
              "correct": 0,
              "explanation": "Removing unwanted noise while preserving the clear voice signal is exactly the kind of task a filter is built to handle."
            }
          },
          {
            "id": "noise-reduction",
            "easy": {
              "question": "What do noise reduction techniques generally try to separate?",
              "choices": [
                "Unwanted random signal components from the meaningful data",
                "The color of a signal from its physical location",
                "A signal's file size from its storage location",
                "A device's brand name from its serial number"
              ],
              "correct": 0,
              "explanation": "Noise reduction aims to separate random, unwanted fluctuations from the actual meaningful signal underneath them."
            },
            "hard": {
              "question": "Why might averaging several sensor readings together help reduce the effect of random noise?",
              "choices": [
                "Random noise tends to cancel out across multiple readings",
                "Averaging readings always makes random noise significantly stronger",
                "A single reading is always more accurate than an average",
                "Noise reduction never actually involves combining multiple readings"
              ],
              "correct": 0,
              "explanation": "Since noise is random, averaging multiple readings tends to cancel it out, revealing a more stable underlying value."
            },
            "bonus": {
              "question": "Which situation shows noise reduction being applied effectively?",
              "choices": [
                "Averaging several temperature readings for a more stable value",
                "Using a single reading with no averaging or filtering applied",
                "Amplifying random fluctuations instead of reducing them",
                "Ignoring sensor readings entirely and guessing a value instead"
              ],
              "correct": 0,
              "explanation": "Averaging several readings to smooth out random fluctuations is a straightforward, practical example of noise reduction."
            }
          },
          {
            "id": "fourier-intuition",
            "easy": {
              "question": "What does Fourier analysis generally do to a complex signal?",
              "choices": [
                "Breaks it down into a combination of simple frequencies",
                "Permanently deletes the signal with no further analysis",
                "Converts the signal into a single fixed color",
                "Increases every part of the signal equally"
              ],
              "correct": 0,
              "explanation": "Fourier analysis decomposes a complex signal into the individual, simple frequencies that combine to form it."
            },
            "hard": {
              "question": "Why is knowing which frequencies are present in a signal useful?",
              "choices": [
                "It helps isolate or remove specific meaningful or unwanted components",
                "Frequency information is never actually useful for any signal task",
                "Every signal always contains the exact same single frequency",
                "Frequencies have no real connection to a signal's content"
              ],
              "correct": 0,
              "explanation": "Identifying specific frequencies makes it possible to isolate meaningful components or remove unwanted ones, like noise."
            },
            "bonus": {
              "question": "Which situation reflects a practical use of Fourier analysis?",
              "choices": [
                "Identifying the specific pitch frequencies present in a musical note",
                "Deleting a signal entirely with no further analysis performed",
                "Ignoring all frequency information contained within a signal",
                "Assuming every signal contains exactly one single frequency"
              ],
              "correct": 0,
              "explanation": "Identifying the specific pitches within a musical note is a classic, intuitive application of Fourier style frequency analysis."
            }
          }
        ]
      },
      {
        "id": "hardware-energy-harvesting",
        "title": "Energy Harvesting & Renewable Power",
        "icon": "\ud83c\udf1e",
        "intro": [
          "This lesson covers energy harvesting and renewable power for electronics, ways devices can generate or manage their own energy. By the end, you will understand the basics of solar power, what energy harvesting means more broadly, what a battery management system does, deeper low power design ideas, and what off grid power involves.",
          "Solar panels convert sunlight directly into electricity using a material that generates a small voltage when exposed to light. Scaling this effect up across many cells is what allows a panel to power real devices.",
          "Energy harvesting captures small amounts of ambient energy, like vibration, heat, or light, and converts it into usable electrical power. This can let some small devices run indefinitely without ever needing a battery replaced.",
          "A battery management system monitors and protects a battery, tracking things like charge level and temperature to prevent unsafe conditions. It helps a battery last longer and operate safely throughout its lifetime.",
          "Low power design goes beyond simply sleeping when idle, also considering choices like efficient components and minimizing how often a device needs to wake up and transmit data. Every reduction in power use can meaningfully extend battery life.",
          "Off grid power means a device or system generates and stores its own energy, without relying on a connection to the main electrical grid. This is essential for equipment placed somewhere a power line simply cannot reach.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "solar-basics",
            "easy": {
              "question": "How does a solar panel generally generate electricity?",
              "choices": [
                "By converting sunlight directly into a small voltage",
                "By burning fuel to spin an internal generator",
                "By storing wind energy inside a battery",
                "By converting sound waves into electrical current"
              ],
              "correct": 0,
              "explanation": "A solar panel's material produces a small voltage when exposed to light, converting sunlight directly into electricity."
            },
            "hard": {
              "question": "Why does a solar panel use many individual cells instead of just one?",
              "choices": [
                "Combining many cells scales up the total usable electricity produced",
                "A single solar cell always produces more power than many combined",
                "Multiple cells are only used to make a panel look larger",
                "Solar cells cannot be combined together in any useful way"
              ],
              "correct": 0,
              "explanation": "Combining many small cells adds their individual contributions together, scaling up the total power a panel can produce."
            },
            "bonus": {
              "question": "Which of these is a typical use of solar power?",
              "choices": [
                "Charging a small sensor placed outdoors in direct sunlight",
                "Powering a device kept permanently inside a dark closet",
                "Charging a battery using only sound waves instead of light",
                "Running a device with absolutely no exposure to light at all"
              ],
              "correct": 0,
              "explanation": "Charging an outdoor sensor exposed to sunlight is a straightforward, practical example of solar power in use."
            }
          },
          {
            "id": "energy-harvesting",
            "easy": {
              "question": "What does 'energy harvesting' generally mean for a small device?",
              "choices": [
                "Capturing small amounts of ambient energy and converting it to power",
                "Physically digging into the ground to find buried batteries",
                "Permanently disabling a device's need for any power source",
                "Converting electrical power back into ambient heat"
              ],
              "correct": 0,
              "explanation": "Energy harvesting captures ambient sources like light, heat, or vibration, converting them into usable electrical power."
            },
            "hard": {
              "question": "Why might energy harvesting let some small devices run indefinitely without a battery replacement?",
              "choices": [
                "They can continuously draw small amounts of power from their surroundings",
                "Energy harvesting always drains a device's battery faster than normal use",
                "Devices using energy harvesting cannot ever consume any power",
                "Ambient energy sources are never available in a device's environment"
              ],
              "correct": 0,
              "explanation": "By continuously capturing small amounts of ambient power, some devices can sustain themselves without ever needing a new battery."
            },
            "bonus": {
              "question": "Which of these is an example of energy harvesting?",
              "choices": [
                "A sensor powered by vibrations from nearby machinery",
                "A device charged by plugging it into a wall outlet",
                "A battery replaced manually once every single month",
                "A device that has been completely powered off"
              ],
              "correct": 0,
              "explanation": "Capturing vibration energy from nearby machinery is a direct, practical example of energy harvesting in action."
            }
          },
          {
            "id": "battery-management-systems",
            "easy": {
              "question": "What does a battery management system generally monitor?",
              "choices": [
                "Charge level and temperature, among other conditions",
                "The color of the device's outer casing",
                "The brand name printed on the battery itself",
                "The number of employees at the battery manufacturer"
              ],
              "correct": 0,
              "explanation": "A battery management system tracks conditions like charge level and temperature to help keep a battery safe and healthy."
            },
            "hard": {
              "question": "Why might a battery management system help a battery last longer over its lifetime?",
              "choices": [
                "It prevents unsafe conditions that can degrade a battery over time",
                "Battery management systems always drain a battery faster than normal",
                "Monitoring a battery has no real effect on its long term lifespan",
                "Battery management systems disable a battery permanently after use"
              ],
              "correct": 0,
              "explanation": "By catching and preventing unsafe conditions, a battery management system helps avoid the kind of stress that shortens battery life."
            },
            "bonus": {
              "question": "Which situation shows a battery management system doing its job?",
              "choices": [
                "Stopping a charge when the battery reaches a safe temperature limit",
                "Ignoring the battery's temperature entirely during charging",
                "Allowing the battery to charge with absolutely no monitoring at all",
                "Disconnecting the battery permanently after a single use"
              ],
              "correct": 0,
              "explanation": "Stopping a charge at a safe temperature limit is exactly the kind of protective behavior a battery management system provides."
            }
          },
          {
            "id": "low-power-design-deep",
            "easy": {
              "question": "Beyond sleeping when idle, what else does thoughtful low power design consider?",
              "choices": [
                "Choosing efficient components and minimizing how often a device wakes",
                "Running every component at maximum power at all times",
                "Ignoring how frequently a device transmits data",
                "Always keeping a device fully awake with no sleep states"
              ],
              "correct": 0,
              "explanation": "Careful low power design also weighs component efficiency and how often a device needs to wake and transmit data."
            },
            "hard": {
              "question": "Why might reducing how often a sensor transmits data meaningfully extend its battery life?",
              "choices": [
                "Transmitting data typically uses more power than staying idle",
                "Transmitting data always uses less power than sitting idle",
                "How often a device transmits has no effect on battery life",
                "Reducing transmissions always drains a battery faster overall"
              ],
              "correct": 0,
              "explanation": "Since transmitting typically draws more power than idling, transmitting less often directly conserves battery energy."
            },
            "bonus": {
              "question": "Which design choice reflects deeper low power thinking?",
              "choices": [
                "Batching several updates together instead of sending each one individually",
                "Transmitting a separate update the instant every tiny change occurs",
                "Running every component at full power regardless of actual need",
                "Ignoring power consumption entirely during the design process"
              ],
              "correct": 0,
              "explanation": "Batching updates together reduces how often the device needs to transmit, directly conserving power over time."
            }
          },
          {
            "id": "off-grid-power",
            "easy": {
              "question": "What does 'off grid power' generally mean?",
              "choices": [
                "Generating and storing energy without relying on the main power grid",
                "Connecting directly to the main electrical grid at all times",
                "Using only power delivered through a standard wall outlet",
                "Having no power source available under any circumstances"
              ],
              "correct": 0,
              "explanation": "Off grid power means a system produces and stores its own energy, independent of a connection to the main electrical grid."
            },
            "hard": {
              "question": "Why might a remote weather station rely on off grid power?",
              "choices": [
                "A power line may not reach its remote physical location",
                "Every location on Earth always has access to grid power",
                "Off grid power is only used in large, densely populated cities",
                "Remote stations never actually require any power source at all"
              ],
              "correct": 0,
              "explanation": "A remote location often has no practical way to connect to the grid, making self sufficient off grid power necessary."
            },
            "bonus": {
              "question": "Which of these is an example of off grid power in use?",
              "choices": [
                "A solar powered sensor placed in a location with no power lines",
                "A desktop computer plugged into a home's electrical outlet",
                "A phone charging from a wall outlet in an office building",
                "A television connected to a standard household power supply"
              ],
              "correct": 0,
              "explanation": "A solar powered sensor operating with no access to power lines is a clear, practical example of off grid power."
            }
          }
        ]
      }
    ]
  },
  {
    "id": "ai-tools",
    "title": "AI Tools",
    "subtitle": "Claude Code, terminal, Linux, Git & AI workflows",
    "icon": "\ud83e\udd16",
    "lessons": [
      {
        "id": "ai-tools-basics",
        "title": "AI Assistant & Terminal Basics",
        "icon": "\ud83e\udd16",
        "intro": [
          "This lesson covers the basics of how AI assistants like Claude work, plus the terminal tool you will often use alongside them. By the end, you will understand what Claude is, how to write a good prompt, what Claude Code adds on top of a normal chat, what the terminal is for, what a skill is, and what makes an agent different from a simple chatbot.",
          "Claude is an AI assistant made by a company called Anthropic. Under the hood, it is a large language model, meaning software trained on an enormous amount of text until it learns the patterns of language well enough to write, explain, and reason about almost anything you ask. It is worth knowing that Claude is not looking anything up like a search engine would. Instead, it generates a response one piece at a time, predicting what should come next based on patterns it learned during training, a bit like how you can finish a familiar song lyric in your head without looking it up.",
          "A prompt is simply what you type to an AI assistant. Just like asking a person a question, a vague prompt tends to get a vague answer, because the assistant has to guess what you actually want. A prompt that states your goal, the format you want, and any constraints usually gets a far more useful reply. Prompting well is really just clear communication, the same skill that helps you get a useful answer from a human colleague.",
          "Claude Code is a tool you run in a terminal that gives Claude direct access to your computer. Instead of only replying in a chat window, it can read your files, make edits, and run commands. Think of the difference as talking to someone through a phone call versus handing them the keys to your workshop. One can only describe what to do, while the other can actually do it, which is what makes Claude Code useful for real software work.",
          "The terminal, also called the command line, is a text based way to control your computer by typing commands instead of clicking icons. It is the exact same computer underneath, just a different way of giving it instructions. Developers often prefer it because typed commands are fast, precise, and can be automated, which is much harder to do by clicking through menus one at a time.",
          "A skill is a packaged set of instructions for one specific, repeatable task, similar to a recipe or a checklist. Instead of figuring out the steps from scratch every time, an assistant loads the skill and follows the same steps, so the task gets done the same reliable way each time. Think about a pilot before takeoff. They do not improvise their safety checks from memory. They follow a written checklist so nothing gets missed, no matter how many times they have flown.",
          "An agent is an AI system that can use tools, like running a search or editing a file, and decide for itself which tools to use and in what order to reach a goal. A plain chatbot can only reply with text. An agent can actually take action and adjust its plan as it goes. Picture the difference between someone who tells you how to plan a trip and someone who actually checks flight prices, compares hotels, and books one that fits your budget.",
          "With those six ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "claude-identity",
            "easy": {
              "question": "Which company created Claude?",
              "choices": [
                "Google",
                "OpenAI",
                "Anthropic",
                "Microsoft"
              ],
              "correct": 2,
              "explanation": "Anthropic created Claude. OpenAI makes ChatGPT and Google makes Gemini, so each company has its own separate AI assistant."
            },
            "hard": {
              "question": "When Claude writes a response, what is actually happening?",
              "choices": [
                "It is predicting the next likely words based on training",
                "It is pulling a matching answer from a stored database",
                "It is sending your question to a human who replies",
                "It is running one fixed script no matter the question"
              ],
              "correct": 0,
              "explanation": "Claude generates a response one piece at a time by predicting what should come next, rather than looking up a pre written answer."
            },
            "bonus": {
              "question": "Which sentence best describes what Claude is?",
              "choices": [
                "A programming language used to build websites",
                "A large language model built by Anthropic",
                "A physical robot that performs tasks",
                "A search engine that indexes web pages"
              ],
              "correct": 1,
              "explanation": "Claude is a large language model, meaning software trained on text, not a physical device or a web index."
            }
          },
          {
            "id": "prompting",
            "easy": {
              "question": "What is a prompt?",
              "choices": [
                "An instruction or question you give an AI",
                "An error message shown by a program",
                "A physical component located inside a computer",
                "A type of file saved on your disk"
              ],
              "correct": 0,
              "explanation": "A prompt is just your input to the assistant. Clearer prompts tend to produce clearer answers."
            },
            "hard": {
              "question": "Which prompt will likely get the best result?",
              "choices": [
                "dogs",
                "Write a 3 sentence, upbeat description of a dog leash for new puppy owners",
                "Tell me stuff",
                "Write something about dogs"
              ],
              "correct": 1,
              "explanation": "It states the goal, the length, the tone, and the audience, four details a vague prompt leaves the assistant to guess."
            },
            "bonus": {
              "question": "Why do vague prompts often lead to vague answers?",
              "choices": [
                "The assistant has to guess what you want",
                "Vague prompts always use much less electricity",
                "The assistant refuses to respond to short prompts",
                "AI systems can only read one sentence"
              ],
              "correct": 0,
              "explanation": "With no specifics to work from, the assistant fills the gaps with generic assumptions."
            }
          },
          {
            "id": "claude-code",
            "easy": {
              "question": "What is Claude Code?",
              "choices": [
                "A mobile app for playing games",
                "A command line tool for editing files and running commands",
                "A shortcut key on your keyboard",
                "A browser extension for blocking ads"
              ],
              "correct": 1,
              "explanation": "Claude Code runs in your terminal and gives Claude direct access to your files and commands."
            },
            "hard": {
              "question": "What makes Claude Code different from a normal chat with an AI?",
              "choices": [
                "It only works without an internet connection",
                "It fully replaces your web browser",
                "It can read, edit, and run files directly",
                "It only works on mobile phones"
              ],
              "correct": 2,
              "explanation": "A normal chat only produces text. Claude Code can act directly on your file system."
            },
            "bonus": {
              "question": "You want an AI to directly edit files on your computer instead of describing changes in chat. Which tool fits?",
              "choices": [
                "A spreadsheet app",
                "A search engine",
                "A basic chatbot",
                "Claude Code"
              ],
              "correct": 3,
              "explanation": "Direct file access and command execution is exactly what Claude Code adds on top of a normal chat."
            }
          },
          {
            "id": "terminal-cli",
            "easy": {
              "question": "What is the terminal, also called the command line?",
              "choices": [
                "A physical port on the computer's back",
                "A specific type of printer",
                "A popular social media app",
                "A text based way to type commands"
              ],
              "correct": 3,
              "explanation": "You type commands as text instead of clicking through menus, same computer, different interface."
            },
            "hard": {
              "question": "Why do developers often prefer the terminal over clicking through menus?",
              "choices": [
                "Menus do not actually exist on any computer",
                "It lets them run precise commands and automate tasks",
                "It is required just to turn the computer on",
                "It looks more impressive, with no other real benefit"
              ],
              "correct": 1,
              "explanation": "Typed commands are fast, precise, and can be chained or scripted, which is hard to do with clicks alone."
            },
            "bonus": {
              "question": "Which of these is something you would type into a terminal?",
              "choices": [
                "Dragging and dropping a file",
                "Double clicking on an icon",
                "Typing cd Documents",
                "Right clicking to select"
              ],
              "correct": 2,
              "explanation": "\"cd Documents\" is a real command. It changes your current directory to Documents."
            }
          },
          {
            "id": "skills",
            "easy": {
              "question": "A 'skill' in an AI assistant is best described as:",
              "choices": [
                "A password used to unlock a feature",
                "A physical type of computer hardware",
                "A reusable set of task instructions",
                "A format used for saving files"
              ],
              "correct": 2,
              "explanation": "A skill packages up the steps for one repeatable job so they are followed the same way every time."
            },
            "hard": {
              "question": "Why does using a skill produce more consistent results than improvising each time?",
              "choices": [
                "It relies on a faster internet connection",
                "It permanently disables every other feature",
                "It is only able to run once daily",
                "It follows the same steps every time"
              ],
              "correct": 3,
              "explanation": "Consistency comes from following the same predefined steps rather than reconstructing the process from scratch each time."
            },
            "bonus": {
              "question": "Which is the best real world comparison for an AI skill?",
              "choices": [
                "A permanently locked door",
                "A pilot's pre flight checklist",
                "A blank sheet of paper",
                "A random flip of a coin"
              ],
              "correct": 1,
              "explanation": "Like a checklist, a skill is written once and reused so nothing gets missed no matter how many times it runs."
            }
          },
          {
            "id": "agents",
            "easy": {
              "question": "What can an agent do that a plain text only chatbot cannot?",
              "choices": [
                "Remember its own given name",
                "Understand basic written English",
                "Decide which tools to use",
                "Run on a home computer"
              ],
              "correct": 2,
              "explanation": "A plain chatbot only replies with text. An agent can choose and use tools to actually take action."
            },
            "hard": {
              "question": "What is the key difference between an agent completing a multi step task and a chatbot describing the same task?",
              "choices": [
                "The chatbot always finishes the task faster",
                "There is no real difference between them",
                "The agent needs no goal to begin",
                "The agent performs the steps and adapts"
              ],
              "correct": 3,
              "explanation": "Agents act and adapt. Chatbots can only tell you what steps you would need to take yourself."
            },
            "bonus": {
              "question": "Which scenario best describes an AI agent rather than a plain chatbot?",
              "choices": [
                "It only answers simple trivia questions",
                "It repeats back whatever you just typed",
                "It checks prices, compares hotels, and books one",
                "It tells you how you might plan a trip"
              ],
              "correct": 2,
              "explanation": "Taking real action toward a goal, not just describing what could be done, is what makes it an agent."
            }
          }
        ]
      },
      {
        "id": "ai-tools-prompting-agents",
        "title": "Prompting & Agent Workflows",
        "icon": "\ud83c\udfaf",
        "intro": [
          "This lesson goes deeper into working effectively with AI assistants and agents. By the end, you will understand why context matters, why examples help, why breaking tasks into steps works better than asking for everything at once, why iterating beats trying to write a perfect prompt upfront, and why an agent picks different tools for different jobs.",
          "Context is background information you give an AI assistant, like which file you mean or what you are trying to accomplish. Without it, the assistant has to guess, which is the same problem you would run into asking a coworker for help with zero details. Giving context narrows down what you actually want instead of leaving the assistant to guess.",
          "Showing an AI assistant an example of the output you want is often clearer than describing it in words. This is sometimes called few shot prompting, since you give a few sample examples before asking your real question. A concrete example usually leaves less room for misinterpretation than an abstract description ever could.",
          "Breaking a big task into smaller steps makes mistakes easier to catch early, before they build on each other. Asking for one piece at a time and checking it as you go is usually safer than asking for an entire complex result all at once, since a small early mistake can otherwise snowball across a large output.",
          "If an AI's first answer is not quite right, giving specific feedback and asking for a revision usually works better than starting over completely. It is often faster to correct a close answer than to try to write the perfect prompt from the very first attempt, since you rarely know every requirement in advance anyway.",
          "An agent picks different tools for different jobs, like searching the web for something current or running code to calculate something exact. Since an assistant's training data has a cutoff date, anything that changes often, like today's weather or a stock price, needs a live tool rather than relying on memory.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "context",
            "easy": {
              "question": "Why does giving an AI assistant context help?",
              "choices": [
                "It is required before the assistant works",
                "It narrows down what you actually want",
                "It slows the assistant down on purpose",
                "It has no real effect on the answer"
              ],
              "correct": 1,
              "explanation": "Context rules out wrong guesses about what you mean, the same way it helps with a human colleague."
            },
            "hard": {
              "question": "You ask an assistant to fix the bug with no other details. What is most likely to happen?",
              "choices": [
                "It will always fix the correct bug",
                "It will ask you to restart your computer",
                "It will refuse to respond at all",
                "It will not know which bug you mean"
              ],
              "correct": 3,
              "explanation": "Without specifics, like which file, what error, and what is expected, the assistant is left guessing."
            },
            "bonus": {
              "question": "Which extra detail would most help an AI understand a coding request?",
              "choices": [
                "Your personal favorite color",
                "The current local time zone",
                "Which file and error message you see",
                "Your computer's exact serial number"
              ],
              "correct": 2,
              "explanation": "The file and the exact error are the details that actually narrow down the problem."
            }
          },
          {
            "id": "examples-fewshot",
            "easy": {
              "question": "What does giving an AI an example of the output you want do?",
              "choices": [
                "It only works for image generation",
                "It shows the assistant the format you expect",
                "It confuses the assistant every time",
                "It is completely and totally ignored"
              ],
              "correct": 1,
              "explanation": "An example shows exactly what good looks like, which is often clearer than describing it in words."
            },
            "hard": {
              "question": "Why might showing two examples work better than describing the format in words?",
              "choices": [
                "There is no real difference between the two approaches",
                "Words are always processed faster than examples",
                "Examples are required by law for AI systems",
                "Examples are often clearer than a written description"
              ],
              "correct": 3,
              "explanation": "A concrete example leaves less room for misinterpretation than an abstract description."
            },
            "bonus": {
              "question": "Which of these is an example of few shot prompting?",
              "choices": [
                "Turning off the internet before prompting",
                "Only ever using one word prompts",
                "Asking a single question with zero context",
                "Showing two sample question and answer pairs first"
              ],
              "correct": 3,
              "explanation": "Few shot means giving a few examples first, so the assistant can match the pattern."
            }
          },
          {
            "id": "breaking-into-steps",
            "easy": {
              "question": "Why does breaking a big task into smaller steps often help an AI assistant?",
              "choices": [
                "AI assistants can only handle one word",
                "It is never actually helpful at all",
                "Smaller steps are easier to get right",
                "It makes the task take much longer"
              ],
              "correct": 2,
              "explanation": "Checking work in small pieces catches errors before they can compound across a large task."
            },
            "hard": {
              "question": "You want an AI to write a whole app in one shot. What is a risk of that approach?",
              "choices": [
                "It guarantees a perfect result every time",
                "There is no meaningful risk at all",
                "The AI will refuse to attempt it",
                "Errors compound across a large output quickly"
              ],
              "correct": 3,
              "explanation": "The bigger the single output, the more a small early mistake can snowball before you notice it."
            },
            "bonus": {
              "question": "Which is the better approach for a complex task?",
              "choices": [
                "Give no details and let the AI guess",
                "Ask for one piece at a time, checking each",
                "Never bother reviewing any of the output",
                "Ask for everything at once and hope"
              ],
              "correct": 1,
              "explanation": "Checking incrementally means you catch problems while they are still small and easy to fix."
            }
          },
          {
            "id": "iterating",
            "easy": {
              "question": "What should you do if an AI's first answer is not quite right?",
              "choices": [
                "Assume it will never be fixable at all",
                "Restart your entire computer right away",
                "Give up on the attempt immediately",
                "Give feedback and ask it to revise"
              ],
              "correct": 3,
              "explanation": "AI assistants respond well to feedback. A quick correction often gets you the rest of the way."
            },
            "hard": {
              "question": "Why is iterating usually faster than trying to write the perfect prompt upfront?",
              "choices": [
                "Perfect prompts are impossible to write, ever",
                "It is easier to correct a close answer",
                "AI assistants always ignore all revisions",
                "Iterating is actually always much slower"
              ],
              "correct": 1,
              "explanation": "You rarely know every requirement in advance. Refining a close answer is usually the faster path."
            },
            "bonus": {
              "question": "Which is a good revision request?",
              "choices": [
                "Repeat the same unchanged prompt again",
                "\"Try again\" with no other detail",
                "\"That's wrong. Try something else.\"",
                "\"This is close, make it shorter and more casual\""
              ],
              "correct": 3,
              "explanation": "Specific feedback about what to change gets you a targeted fix instead of another guess."
            }
          },
          {
            "id": "tool-choice",
            "easy": {
              "question": "Why does an agent choose different tools for different tasks?",
              "choices": [
                "Tools are purely decorative and do not affect anything",
                "It picks tools completely at random each time",
                "Different tasks need different tool capabilities",
                "There is only ever one tool available"
              ],
              "correct": 2,
              "explanation": "A search tool and a code execution tool solve different problems. The agent matches the tool to the job."
            },
            "hard": {
              "question": "An agent needs today's weather. Why can't it just answer from memory?",
              "choices": [
                "Agents are physically unable to check the weather",
                "Weather never changes, so memory is always accurate",
                "Live data is always less accurate than memory",
                "Its training data has a fixed cutoff date"
              ],
              "correct": 3,
              "explanation": "Training data is frozen at a point in time. Anything that changes daily needs a live lookup."
            },
            "bonus": {
              "question": "Which task would require an agent to use a tool rather than answer from memory?",
              "choices": [
                "Defining a common English word choice",
                "Checking the current price of a stock",
                "Describing what the computer's CPU does",
                "Explaining what a variable is in programming"
              ],
              "correct": 1,
              "explanation": "Stock prices change constantly, so only a live lookup, not memorized training data, can be accurate."
            }
          }
        ]
      },
      {
        "id": "ai-tools-linux-basics",
        "title": "Linux Basics",
        "icon": "\ud83d\udc27",
        "intro": [
          "This lesson covers the basics of Linux, the free and open source operating system that powers many servers and developer tools. By the end, you will understand what Linux is, how its filesystem is organized, what file permissions control, what a package manager does, and what a process is.",
          "Linux is a free, open source operating system, similar in role to Windows or macOS but built and maintained openly. Its flexibility, low cost, and stability make it a common choice for servers that need to run reliably, often without a screen attached at all.",
          "Linux organizes everything under a single unified folder tree, starting at the root directory, written as /, rather than separate drive letters like C: and D:. A folder like /home typically holds each user's personal files within that same structure.",
          "File permissions control who can read, write, or run a particular file, which helps keep a system secure and organized. A system administrator might restrict write permission on an important configuration file specifically to prevent accidental or unauthorized changes.",
          "A package manager is a tool for installing, updating, and removing software, along with anything else that software depends on. Installing software this way is often safer than downloading it from a random website, since packages usually come from a trusted, maintained repository.",
          "A process is a running instance of a program, with its own allocated memory and resources. Viewing a list of running processes is useful for checking what is using resources, or for stopping a program that has become stuck.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-linux",
            "easy": {
              "question": "What is Linux?",
              "choices": [
                "A free, open source operating system",
                "A brand of computer hardware",
                "A programming language",
                "A type of computer virus"
              ],
              "correct": 0,
              "explanation": "Linux is a free, open source operating system, similar in role to Windows or macOS but built and maintained openly."
            },
            "hard": {
              "question": "Why do many servers and developer tools run on Linux instead of a desktop operating system?",
              "choices": [
                "It is free, customizable, and reliable without a screen",
                "Linux cannot run any software at all",
                "Servers are physically required to use Linux by law",
                "Linux only works on smartphone devices"
              ],
              "correct": 0,
              "explanation": "Linux's flexibility, low cost, and stability make it a common choice for servers that run continuously in the background."
            },
            "bonus": {
              "question": "Which of these is an example of a Linux distribution?",
              "choices": [
                "Ubuntu",
                "Microsoft Word",
                "Google Chrome",
                "Photoshop"
              ],
              "correct": 0,
              "explanation": "Ubuntu is a popular Linux distribution, a complete packaged version of Linux, while the others are applications."
            }
          },
          {
            "id": "filesystem-hierarchy",
            "easy": {
              "question": "In Linux, what does the root directory, written as /, represent?",
              "choices": [
                "The top level folder containing every other folder",
                "A folder only used for deleted files",
                "The user's own personal desktop",
                "A temporary folder that clears itself every second"
              ],
              "correct": 0,
              "explanation": "Everything on a Linux system lives somewhere underneath the root directory, the very top of the folder structure."
            },
            "hard": {
              "question": "Why does Linux use a single unified folder tree starting at /, instead of separate drive letters like C: and D:?",
              "choices": [
                "Every file and device is organized under one consistent structure",
                "Linux computers do not actually have any storage devices",
                "Separate drive letters are required for all Linux systems",
                "Linux cannot organize more than one folder at a time"
              ],
              "correct": 0,
              "explanation": "Linux organizes everything, including other drives, under one tree starting at root, rather than separate lettered drives."
            },
            "bonus": {
              "question": "Which of these is a typical Linux folder, and what is it commonly used for?",
              "choices": [
                "/home, which holds each user's personal files",
                "/home, which stores printer settings only",
                "/home, which is reserved for the operating system kernel",
                "/home, which cannot contain any files at all"
              ],
              "correct": 0,
              "explanation": "The /home directory is where each user's personal files and folders typically live on a Linux system."
            }
          },
          {
            "id": "permissions",
            "easy": {
              "question": "What do file permissions in Linux control?",
              "choices": [
                "Who can read, write, or run a particular file",
                "The color a file appears in a file browser",
                "How large a file is allowed to be",
                "The internet speed available to a file"
              ],
              "correct": 0,
              "explanation": "Permissions determine which users can read, modify, or execute a file, helping keep a system secure and organized."
            },
            "hard": {
              "question": "Why might a system administrator restrict write permission on an important configuration file?",
              "choices": [
                "To prevent accidental or unauthorized changes to that file",
                "Restricting permissions always deletes the file completely",
                "Write permission has no real effect at all",
                "It is required to make the file open faster"
              ],
              "correct": 0,
              "explanation": "Limiting who can write to a sensitive file helps prevent accidental changes or unauthorized tampering."
            },
            "bonus": {
              "question": "Which of these describes a file with permission problems?",
              "choices": [
                "A script that fails to run because it lacks execute permission",
                "A file that opens and runs exactly as expected",
                "A file that is simply too large to store",
                "A file with an unusual but valid name"
              ],
              "correct": 0,
              "explanation": "A script failing specifically because it lacks execute permission is a classic permissions related problem."
            }
          },
          {
            "id": "package-managers",
            "easy": {
              "question": "What is a 'package manager' in Linux?",
              "choices": [
                "A tool for installing, updating, and removing software",
                "A tool for managing physical computer hardware",
                "A type of computer virus",
                "A brand of Linux distribution"
              ],
              "correct": 0,
              "explanation": "A package manager handles installing, updating, and removing software, along with the other software it depends on."
            },
            "hard": {
              "question": "Why is installing software through a package manager often safer than downloading it from a random website?",
              "choices": [
                "Packages usually come from a trusted, maintained repository",
                "Package managers always install every file on the entire computer",
                "Random websites are always faster to download from",
                "Package managers cannot actually install any software"
              ],
              "correct": 0,
              "explanation": "Software from a package manager's repository is typically vetted and maintained, reducing the risk compared to random downloads."
            },
            "bonus": {
              "question": "Which of these is an example of using a package manager?",
              "choices": [
                "Running a command to install a text editor",
                "Manually rewiring a computer's internal hardware",
                "Changing your desktop wallpaper image",
                "Restarting the entire computer"
              ],
              "correct": 0,
              "explanation": "Running an install command through a package manager is exactly what that tool is designed for."
            }
          },
          {
            "id": "processes",
            "easy": {
              "question": "What is a 'process' in an operating system like Linux?",
              "choices": [
                "A running instance of a program",
                "A physical cable connecting two computers",
                "A file stored on the hard drive",
                "A type of computer virus"
              ],
              "correct": 0,
              "explanation": "A process is a program that is currently running, with its own allocated memory and resources."
            },
            "hard": {
              "question": "Why might you want to view a list of running processes on a Linux system?",
              "choices": [
                "To check resource usage or stop a stuck program",
                "Viewing processes permanently deletes them from the computer",
                "It is required just to turn on the computer",
                "Processes cannot be viewed on any Linux system"
              ],
              "correct": 0,
              "explanation": "Listing processes helps you see what is currently running, which is useful for troubleshooting or freeing up resources."
            },
            "bonus": {
              "question": "Which situation would likely involve checking running processes?",
              "choices": [
                "A program is frozen and using many resources",
                "You want to change your desktop wallpaper",
                "You are writing a quick email",
                "You are adjusting your screen brightness"
              ],
              "correct": 0,
              "explanation": "Checking running processes is a natural step when troubleshooting a frozen or resource heavy program."
            }
          }
        ]
      },
      {
        "id": "ai-tools-git-basics",
        "title": "Git Basics",
        "icon": "\ud83c\udf3f",
        "intro": [
          "This lesson covers the basics of Git, the version control system most developers use to track and share changes to their code. By the end, you will understand what version control is for, what a commit is, what a branch is, what staging means, and what a remote repository is.",
          "Version control tracks changes to files over time, letting you review, compare, or revert to earlier versions when needed. It becomes especially useful when multiple people work on the same project, since it helps track who changed what and can merge everyone's work together.",
          "A commit is a saved snapshot of your project's files at a point in time, along with a short message describing what changed. Writing a clear commit message helps explain the purpose of that change to anyone reviewing the history later, including your future self.",
          "A branch is a separate line of development that diverges from the main project, letting you work on changes without affecting the stable main version. Developers often create a new branch before starting a feature, then merge it back in once it is ready.",
          "Staging means marking specific changes to be included in your next commit, rather than committing everything automatically. This lets a developer keep each commit focused on one specific, related change, which makes the project's history easier to follow.",
          "A remote repository is a copy of the project hosted elsewhere, like on GitHub, separate from your own computer. Developers typically push their commits to a remote repository to back up their work and share it with collaborators.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "version-control",
            "easy": {
              "question": "What is the basic purpose of a version control system like Git?",
              "choices": [
                "To track changes to files over time",
                "To permanently delete old versions of a file",
                "To speed up how fast a computer runs",
                "To design the visual layout of a website"
              ],
              "correct": 0,
              "explanation": "Version control records a history of changes to your files, letting you review, compare, or revert to earlier versions."
            },
            "hard": {
              "question": "Why is version control especially useful when multiple people work on the same project?",
              "choices": [
                "It helps track who changed what, and can merge everyone's work together",
                "It prevents more than one person from ever opening the project",
                "It automatically writes all the code for the team",
                "It has no real benefit for teams, only individuals"
              ],
              "correct": 0,
              "explanation": "Version control tracks each contributor's changes and provides tools to combine everyone's work without losing anything."
            },
            "bonus": {
              "question": "Which situation shows version control being useful?",
              "choices": [
                "Reverting a file back to before a mistake",
                "Formatting an entire hard drive",
                "Installing a new operating system",
                "Charging a laptop's battery fully"
              ],
              "correct": 0,
              "explanation": "Being able to revert to an earlier, working version is one of the core benefits of using version control."
            }
          },
          {
            "id": "commits",
            "easy": {
              "question": "What is a 'commit' in Git?",
              "choices": [
                "A saved snapshot of your project's files",
                "A command that deletes your entire project",
                "A specific type of computer hardware",
                "A simple tool for editing images"
              ],
              "correct": 0,
              "explanation": "A commit records a snapshot of your project at that moment, along with a message describing what changed."
            },
            "hard": {
              "question": "Why do developers usually write a short message describing what each commit changes?",
              "choices": [
                "It explains the purpose of that change later",
                "Commit messages are required for code to run",
                "Messages are only ever shown to the author",
                "Writing a message deletes the previous commit automatically"
              ],
              "correct": 0,
              "explanation": "A clear commit message helps anyone, including your future self, understand why a particular change was made."
            },
            "bonus": {
              "question": "Which of these is an example of a good commit message?",
              "choices": [
                "Fix bug where login form accepted an empty password",
                "just \"asdf\"",
                "just \"stuff\"",
                "just \"changes\""
              ],
              "correct": 0,
              "explanation": "A specific, descriptive message explains exactly what changed, unlike the vague, unhelpful alternatives."
            }
          },
          {
            "id": "branches",
            "easy": {
              "question": "What is a 'branch' in Git?",
              "choices": [
                "A separate line of development from the main project",
                "A physical cable connecting two computers",
                "A harmful type of computer virus",
                "A folder that cannot be edited"
              ],
              "correct": 0,
              "explanation": "A branch lets you work on changes separately from the main project, without affecting it until you are ready to merge."
            },
            "hard": {
              "question": "Why might a developer create a new branch before starting work on a new feature?",
              "choices": [
                "It isolates unfinished work from the stable main version of the project",
                "Branches are required before any code can be written at all",
                "Creating a branch permanently deletes the main project",
                "A branch prevents the developer from saving any changes"
              ],
              "correct": 0,
              "explanation": "Working on a branch keeps experimental or unfinished changes separate until they are ready to merge into the main project."
            },
            "bonus": {
              "question": "Which situation describes a typical use of a branch?",
              "choices": [
                "Building a new feature before merging it in",
                "Permanently deleting the entire project's history",
                "Renaming just a single file",
                "Changing your computer's desktop wallpaper image"
              ],
              "correct": 0,
              "explanation": "Building a feature in isolation before merging it is exactly what branches are designed for."
            }
          },
          {
            "id": "staging",
            "easy": {
              "question": "In Git, what does 'staging' a change mean?",
              "choices": [
                "Marking specific changes to be included in the next commit",
                "Permanently deleting a change from the project",
                "Uploading the entire project to the internet",
                "Undoing every change ever made to the project"
              ],
              "correct": 0,
              "explanation": "Staging selects which specific changes will be included when you make your next commit, rather than all of them automatically."
            },
            "hard": {
              "question": "Why might a developer stage only some of their changed files before committing?",
              "choices": [
                "To keep each commit focused on one specific, related change",
                "Staging is required before a computer can save any file at all",
                "Unstaged files are automatically deleted from the computer",
                "Staging combines every project on the computer into one"
              ],
              "correct": 0,
              "explanation": "Staging selectively lets a developer group only related changes into a single, focused, easy to understand commit."
            },
            "bonus": {
              "question": "Which action describes staging a file in Git?",
              "choices": [
                "Selecting an edited file for the next commit",
                "Permanently deleting a file from the hard drive",
                "Uploading a photo to a social media site",
                "Turning off your entire computer"
              ],
              "correct": 0,
              "explanation": "Selecting a changed file to include in the next commit is exactly what staging means in Git."
            }
          },
          {
            "id": "remote-repos",
            "easy": {
              "question": "What is a 'remote repository' in Git?",
              "choices": [
                "A copy of the project hosted elsewhere",
                "A file that only exists on your own computer",
                "A harmful type of computer virus",
                "A physical hard drive plugged into your computer"
              ],
              "correct": 0,
              "explanation": "A remote repository is a version of the project hosted on another server, often used for backup and collaboration."
            },
            "hard": {
              "question": "Why do developers typically push their commits to a remote repository, like on GitHub?",
              "choices": [
                "To back up their work and share it with collaborators",
                "Pushing permanently deletes the commit from their own computer",
                "It is the only way to write any code at all",
                "Remote repositories cannot be accessed by anyone else"
              ],
              "correct": 0,
              "explanation": "Pushing commits shares your work with a remote server, which backs it up and makes it available to collaborators."
            },
            "bonus": {
              "question": "Which of these describes using a remote repository?",
              "choices": [
                "Pushing your latest commits to a shared project",
                "Saving a file only to your own desktop",
                "Printing out a document on paper",
                "Deleting a folder from your computer"
              ],
              "correct": 0,
              "explanation": "Pushing commits to a shared project on GitHub is a direct example of working with a remote repository."
            }
          }
        ]
      },
      {
        "id": "ai-tools-responsible-ai",
        "title": "Using AI Responsibly",
        "icon": "\ud83d\udee1\ufe0f",
        "intro": [
          "This lesson covers how to use AI assistants responsibly, an important skill alongside knowing how to prompt them well. By the end, you will understand what an AI hallucination is, why verifying output matters, what a knowledge cutoff is, why privacy matters when using AI tools, and why human review still matters.",
          "A hallucination is when an AI assistant confidently states something false or made up as if it were true. This can be misleading, since an AI can phrase a wrong answer just as smoothly and confidently as a correct one.",
          "Because an AI can be confidently wrong, it is worth verifying important information it gives you, especially before relying on it. For code, that means actually reading it and testing that it behaves as expected, rather than assuming it is correct simply because it looks reasonable.",
          "An AI model's knowledge cutoff is the date after which it has no built in knowledge of events, since its training data is frozen at that point. This is exactly why an assistant needs a live tool, rather than memory alone, to answer a question about today's news.",
          "Sensitive personal information you share with an AI assistant may be stored, logged, or used in ways you cannot fully control, so it is worth being careful. Avoiding pasting things like passwords or private records into a prompt is a simple, sensible habit.",
          "Since AI assistants can make mistakes, having a human review important decisions or code before they are finalized adds a valuable safety layer. This is why many companies require human approval before AI generated code is deployed to real users.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "hallucinations",
            "easy": {
              "question": "What does it mean when an AI assistant 'hallucinates'?",
              "choices": [
                "It confidently states something false as if true",
                "It shows a picture instead of text",
                "It refuses to answer any question at all",
                "It only happens when the internet is disconnected"
              ],
              "correct": 0,
              "explanation": "A hallucination is when an AI states something incorrect or fabricated with the same confidence as a correct answer."
            },
            "hard": {
              "question": "Why can an AI's confident tone be misleading when it comes to hallucinations?",
              "choices": [
                "Confidence in wording does not guarantee the underlying information is accurate",
                "AI assistants are always right whenever they sound confident",
                "A hallucination only ever happens when the AI sounds unsure",
                "Confident answers are always double checked automatically before showing you"
              ],
              "correct": 0,
              "explanation": "An AI can phrase a wrong answer just as smoothly and confidently as a correct one, which is exactly the risk."
            },
            "bonus": {
              "question": "Which situation describes an AI hallucination?",
              "choices": [
                "An AI confidently cites a study that does not actually exist",
                "An AI correctly answers a basic math question",
                "An AI asks a clarifying question before answering",
                "An AI says it does not know the answer"
              ],
              "correct": 0,
              "explanation": "Confidently citing a source that does not exist is a classic example of an AI hallucinating information."
            }
          },
          {
            "id": "verifying-output",
            "easy": {
              "question": "Why is it a good idea to verify important information an AI gives you?",
              "choices": [
                "AI assistants can sometimes be confidently wrong",
                "AI assistants are always completely accurate",
                "Verifying information is only necessary for images",
                "AI generated answers cannot ever be checked"
              ],
              "correct": 0,
              "explanation": "Because an AI can be confidently wrong, checking important claims against a reliable source is a sensible habit."
            },
            "hard": {
              "question": "What is a reasonable way to verify an AI generated code suggestion before using it?",
              "choices": [
                "Read through it and test that it actually behaves as expected",
                "Assume it is correct simply because it compiles without errors",
                "Never check it, since AI code is always correct",
                "Delete it immediately without reading it at all"
              ],
              "correct": 0,
              "explanation": "Reading the code and actually testing its behavior is the most reliable way to confirm it does what you expect."
            },
            "bonus": {
              "question": "Which action is a reasonable way to verify a fact an AI gave you?",
              "choices": [
                "Checking it against a trusted, independent source",
                "Assuming it is true because it sounded confident",
                "Repeating the same question and expecting a different answer",
                "Simply ignoring the question completely"
              ],
              "correct": 0,
              "explanation": "Cross checking a claim against an independent, trusted source is a direct and reliable way to verify it."
            }
          },
          {
            "id": "knowledge-cutoff",
            "easy": {
              "question": "What does an AI model's 'knowledge cutoff' refer to?",
              "choices": [
                "The date after which the model has no built in knowledge of events",
                "The maximum number of words it can ever generate",
                "The exact moment the model was turned off permanently",
                "A setting that limits how many users can access it"
              ],
              "correct": 0,
              "explanation": "A knowledge cutoff is the point in time where an AI's training data ends, so it has no built in knowledge past that date."
            },
            "hard": {
              "question": "Why might an AI assistant need a tool, rather than its own memory, to answer a question about today's news?",
              "choices": [
                "Its training data has a cutoff date and does not include recent events",
                "AI assistants are physically unable to discuss any news topic",
                "Tools are never actually needed for any kind of question",
                "Today's news is always included automatically in its training"
              ],
              "correct": 0,
              "explanation": "Since training data is frozen at a point in time, a live tool is needed to get information from after that cutoff."
            },
            "bonus": {
              "question": "Which question would most likely require a live tool rather than the AI's built in knowledge?",
              "choices": [
                "What happened in the news earlier today?",
                "What is the capital of France?",
                "What does the word 'ocean' mean?",
                "How do you spell a common word?"
              ],
              "correct": 0,
              "explanation": "Today's news falls after any fixed training cutoff, so it requires a live tool rather than memorized knowledge."
            }
          },
          {
            "id": "privacy",
            "easy": {
              "question": "Why should you be careful about sharing sensitive personal information with an AI assistant?",
              "choices": [
                "It may be stored or logged without your control",
                "AI assistants immediately forget everything you type",
                "Sharing sensitive information always improves the AI's answers",
                "There is no real reason for caution"
              ],
              "correct": 0,
              "explanation": "Depending on the service, what you share may be stored or logged, so it is wise to avoid sharing sensitive data unnecessarily."
            },
            "hard": {
              "question": "Which of these is a reasonable privacy habit when using an AI assistant?",
              "choices": [
                "Avoiding pasting sensitive passwords or private records into a prompt",
                "Sharing your full financial details with every AI tool you try",
                "Assuming no AI service ever stores anything you type",
                "Posting private conversations publicly to test the AI"
              ],
              "correct": 0,
              "explanation": "Avoiding sensitive data like passwords in a prompt is a simple, sensible habit regardless of the specific AI tool."
            },
            "bonus": {
              "question": "Which example shows good privacy awareness when using an AI tool?",
              "choices": [
                "Removing personal details before pasting a document into a prompt",
                "Pasting an entire medical record for a low stakes question",
                "Sharing a password so the AI can log into an account for you",
                "Assuming privacy settings never matter for any AI tool"
              ],
              "correct": 0,
              "explanation": "Removing personal details before sharing a document is a straightforward way to reduce unnecessary privacy risk."
            }
          },
          {
            "id": "human-review",
            "easy": {
              "question": "Why should a human generally review important decisions or code before they are finalized, even if an AI helped produce them?",
              "choices": [
                "AI assistants can make mistakes, so review helps",
                "Human review is only useful for handwritten documents",
                "AI generated work never needs any review at all",
                "Reviewing work always makes the process less reliable"
              ],
              "correct": 0,
              "explanation": "Since AI can make mistakes, having a human review important output adds a valuable extra layer of quality control."
            },
            "hard": {
              "question": "Why might a company require human approval before AI generated code is deployed to real users?",
              "choices": [
                "To catch mistakes or unintended behavior before they affect real users",
                "Human approval is purely a formality with no actual purpose",
                "AI generated code is always guaranteed to be flawless",
                "Deploying code never carries any risk at all"
              ],
              "correct": 0,
              "explanation": "A human review step exists specifically to catch problems before they can affect real users in production."
            },
            "bonus": {
              "question": "Which situation shows appropriate human review of AI assisted work?",
              "choices": [
                "A developer testing and reading AI generated code before merging it",
                "Automatically deploying any AI generated code with zero review",
                "Assuming an AI's first suggestion is always the final answer",
                "Skipping testing because the AI wrote the code"
              ],
              "correct": 0,
              "explanation": "Testing and reading the code before merging it is exactly the kind of human review that catches potential problems."
            }
          }
        ]
      },
      {
        "id": "ai-tools-shell-scripting",
        "title": "Shell Scripting Basics",
        "icon": "\ud83d\udcdc",
        "intro": [
          "This lesson covers the basics of shell scripting, a natural next step once you are comfortable with individual terminal commands. By the end, you will understand what a shell script is, how to define a variable in one, what a loop does, what a conditional check does, and what it takes to actually run a script.",
          "A shell script saves a sequence of terminal commands into a file, so they can all run together instead of being typed one at a time. Someone who runs the same five commands every day could save time, and avoid mistakes, by saving them into a script instead.",
          "A shell variable is typically defined with a simple assignment, like name=value. Storing something like a folder path in a variable means you only have to update it in one place if that path ever changes, instead of everywhere it appears.",
          "A loop repeats a set of commands automatically, often once for each item in a list, like every file in a folder. Instead of writing 100 separate commands to rename 100 files, a loop applies the same renaming logic to each one automatically.",
          "An if statement runs certain commands only when a condition is true. A backup script might check whether a folder exists before trying to copy files into it, avoiding an error from writing into a folder that is not actually there.",
          "Before you can run a script directly, like typing ./backup.sh, it usually needs execute permission. A script that fails with a permission denied error the first time you try running it often just needs that permission added.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-a-script",
            "easy": {
              "question": "What is a shell script, in simple terms?",
              "choices": [
                "A saved file of terminal commands",
                "A common type of computer virus",
                "A printed document listing computer specifications",
                "A single command typed directly into the terminal"
              ],
              "correct": 0,
              "explanation": "A shell script saves a sequence of terminal commands into a file, so they can all be run together instead of typed one at a time."
            },
            "hard": {
              "question": "Why might someone write a shell script instead of typing the same five commands manually every day?",
              "choices": [
                "It saves time and avoids mistakes from repeating the same steps by hand",
                "Scripts can only ever contain a single command each",
                "Typing commands manually is always faster than any script",
                "Shell scripts are not allowed to run more than one command"
              ],
              "correct": 0,
              "explanation": "Saving repeated steps into a script means running them reliably with one command, instead of retyping and risking mistakes."
            },
            "bonus": {
              "question": "Which situation is a good reason to write a shell script?",
              "choices": [
                "Automating a repetitive daily backup process",
                "Running a single command typed only once",
                "Printing out a document on paper",
                "Charging your laptop overnight fully"
              ],
              "correct": 0,
              "explanation": "A repetitive task you perform regularly, like a daily backup, is exactly the kind of job scripts are built to automate."
            }
          },
          {
            "id": "variables-in-shell",
            "easy": {
              "question": "How do you generally define a variable in a shell script?",
              "choices": [
                "By assigning a value with an equals sign, like name=value",
                "By printing the value directly to the terminal only",
                "By deleting the shell script entirely",
                "By opening a completely different program"
              ],
              "correct": 0,
              "explanation": "Shell variables are typically defined with a simple name=value assignment, with no spaces around the equals sign."
            },
            "hard": {
              "question": "Why might a script use a variable to store a folder path, instead of typing that path out every time?",
              "choices": [
                "It makes the script easier to update if the path ever changes",
                "Variables are not allowed to store any kind of text",
                "Typing the same path repeatedly is required by every script",
                "Variables can only ever store a single number"
              ],
              "correct": 0,
              "explanation": "Storing the path once in a variable means updating it in a single place, rather than every spot it appears in the script."
            },
            "bonus": {
              "question": "Which of these is an example of setting a shell variable?",
              "choices": [
                "backup_dir=/home/guest/backups",
                "cd /home/guest/backups",
                "ls /home/guest/backups",
                "rm /home/guest/backups"
              ],
              "correct": 0,
              "explanation": "backup_dir=/home/guest/backups assigns a value to a variable, unlike the other options which are commands, not assignments."
            }
          },
          {
            "id": "shell-loops",
            "easy": {
              "question": "What does a loop in a shell script let you do?",
              "choices": [
                "Repeat a set of commands automatically",
                "Delete the entire script permanently",
                "Run only a single command once",
                "Turn off the computer automatically"
              ],
              "correct": 0,
              "explanation": "A loop repeats a block of commands, often once for each item in a list, without you having to write it out repeatedly."
            },
            "hard": {
              "question": "Why might a script use a loop to rename 100 files, instead of writing 100 separate rename commands?",
              "choices": [
                "The loop applies the same rename logic to every file automatically",
                "Loops can only ever run a single time no matter what",
                "Writing 100 separate commands is required by every shell",
                "Loops are not able to work with more than one file"
              ],
              "correct": 0,
              "explanation": "A loop applies the same steps to each file automatically, replacing what would otherwise be 100 separately written commands."
            },
            "bonus": {
              "question": "Which task is a good fit for a shell loop?",
              "choices": [
                "Processing every file in a folder the same way",
                "Running a single command exactly once",
                "Printing one line of text a single time",
                "Turning on a computer for the first time"
              ],
              "correct": 0,
              "explanation": "Processing every file in a folder the same way is exactly the repetitive task a loop is designed to simplify."
            }
          },
          {
            "id": "shell-conditionals",
            "easy": {
              "question": "What does an 'if' statement do in a shell script?",
              "choices": [
                "It runs certain commands only when a condition is true",
                "It deletes every file in the current folder",
                "It always runs every command in the script",
                "It permanently disables the script"
              ],
              "correct": 0,
              "explanation": "An if statement checks a condition and only runs its commands when that condition holds true, just like in other programming languages."
            },
            "hard": {
              "question": "Why might a backup script check 'if a folder exists' before trying to copy files into it?",
              "choices": [
                "To avoid an error writing into a missing folder",
                "Checking conditions always deletes the folder being checked",
                "Scripts are not allowed to check anything before running",
                "The check guarantees the folder will be created automatically"
              ],
              "correct": 0,
              "explanation": "Checking first avoids errors, since trying to write files into a folder that does not exist would otherwise fail."
            },
            "bonus": {
              "question": "Which situation is a good use for a conditional check in a script?",
              "choices": [
                "Only deleting old backups if there are more than 10",
                "Always deleting every file with no conditions at all",
                "Running the exact same command regardless of any circumstance",
                "Ignoring whether a required folder actually exists"
              ],
              "correct": 0,
              "explanation": "Applying a rule only when a specific condition is met, like having more than 10 old backups, is a natural use of a conditional."
            }
          },
          {
            "id": "running-scripts",
            "easy": {
              "question": "What is typically required before you can run a shell script directly, like ./backup.sh?",
              "choices": [
                "The script needs execute permission",
                "The script must be converted into a different programming language",
                "The script must be printed on paper first",
                "The computer must be disconnected from the internet"
              ],
              "correct": 0,
              "explanation": "A script needs execute permission before the system will let you run it directly, similar to any other executable file."
            },
            "hard": {
              "question": "Why might a script fail with a 'permission denied' error the first time you try to run it?",
              "choices": [
                "It has not yet been given execute permission",
                "The script file has been permanently deleted",
                "The terminal has stopped accepting any commands",
                "The script contains no commands whatsoever"
              ],
              "correct": 0,
              "explanation": "Newly created script files often lack execute permission by default, which needs to be added before they can run directly."
            },
            "bonus": {
              "question": "Which command would typically fix a script that cannot be run due to missing permissions?",
              "choices": [
                "chmod +x backup.sh",
                "rm backup.sh",
                "cat backup.sh",
                "mkdir backup.sh"
              ],
              "correct": 0,
              "explanation": "chmod plus x grants execute permission to a file, which is exactly what is needed to run a script directly."
            }
          }
        ]
      },
      {
        "id": "ai-tools-git-advanced",
        "title": "Advanced Git Workflows",
        "icon": "\ud83d\udd00",
        "intro": [
          "This lesson goes deeper into Git, covering workflows that come up constantly once you are collaborating on real projects. By the end, you will understand what a merge conflict is, what rebasing does, what a pull request is for, what a .gitignore file does, and what git stash lets you do.",
          "A merge conflict happens when Git cannot automatically combine two different changes to the same lines of a file. If two developers edit the exact same line at the same time, Git has no way to know automatically which version should win, so it asks you to decide.",
          "Rebasing replays your branch's commits on top of another branch's latest changes, often used to bring a feature branch up to date with main. Developers commonly rebase onto the latest main branch before opening a pull request, to incorporate recent changes and keep the history cleaner.",
          "A pull request proposes changes from one branch to be reviewed and merged into another. Many teams require review before merging, since a second person can catch mistakes or suggest improvements before the changes become permanent.",
          "A .gitignore file tells Git which files or folders it should not track. Something like a node_modules folder is a common entry, since it is large, automatically regenerable, and does not need to be tracked.",
          "Git stash temporarily sets aside uncommitted changes without committing them, which is useful when you need to quickly switch branches but your current work is not ready to commit yet.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "merge-conflicts",
            "easy": {
              "question": "What is a 'merge conflict' in Git?",
              "choices": [
                "Two changes to the same lines that cannot merge automatically",
                "A type of computer virus that deletes your repository",
                "A conflict between two completely separate, unrelated projects",
                "An error only happening when a repository is created"
              ],
              "correct": 0,
              "explanation": "A merge conflict happens when Git cannot automatically decide how to combine two different changes to the same lines of a file."
            },
            "hard": {
              "question": "Why might two developers editing the same line of the same file at the same time cause a merge conflict?",
              "choices": [
                "Git cannot automatically tell which of the two conflicting changes should win",
                "Merge conflicts only ever happen when editing completely different files",
                "Git always automatically deletes both changes without asking",
                "Two people are never able to edit the same file at all"
              ],
              "correct": 0,
              "explanation": "When both changes touch the exact same lines, Git has no way to automatically know which version is correct, so it asks you."
            },
            "bonus": {
              "question": "Which situation is likely to cause a merge conflict?",
              "choices": [
                "Two branches both changing the same line of the same file differently",
                "One branch adding a new file that does not exist anywhere else",
                "Two branches that never touch any of the same files",
                "A single developer working completely alone on one branch"
              ],
              "correct": 0,
              "explanation": "Conflicting edits to the exact same line are the classic trigger for a merge conflict, since Git cannot resolve that automatically."
            }
          },
          {
            "id": "rebasing",
            "easy": {
              "question": "What does 'rebasing' a branch generally do?",
              "choices": [
                "It replays your branch's commits on top of another branch's latest changes",
                "It permanently deletes every commit in your branch",
                "It renames your branch without changing anything else",
                "It merges every branch in the repository into one"
              ],
              "correct": 0,
              "explanation": "Rebasing takes your branch's commits and reapplies them on top of another branch, often to include its latest changes."
            },
            "hard": {
              "question": "Why might a developer rebase their feature branch onto the latest main branch before opening a pull request?",
              "choices": [
                "To incorporate the newest changes and keep the history cleaner",
                "Rebasing permanently deletes the feature branch entirely",
                "Rebasing is required before any commit can ever be made",
                "It guarantees the pull request will be rejected automatically"
              ],
              "correct": 0,
              "explanation": "Rebasing onto the latest main branch pulls in recent changes and can produce a cleaner, more linear commit history."
            },
            "bonus": {
              "question": "Which situation describes a typical reason to rebase?",
              "choices": [
                "Updating your feature branch with the latest changes from main",
                "Permanently deleting your entire project's history",
                "Creating a repository for the very first time",
                "Renaming a single file inside your project"
              ],
              "correct": 0,
              "explanation": "Bringing your branch up to date with the latest changes from main is a common, typical reason developers rebase."
            }
          },
          {
            "id": "pull-requests",
            "easy": {
              "question": "What is a 'pull request' used for?",
              "choices": [
                "Proposing changes from one branch to be reviewed and merged into another",
                "Permanently deleting a branch from the repository",
                "Downloading an entirely unrelated project from the internet",
                "Renaming the main branch of a repository"
              ],
              "correct": 0,
              "explanation": "A pull request proposes merging changes from one branch into another, giving others a chance to review before it happens."
            },
            "hard": {
              "question": "Why do many teams require a pull request to be reviewed before it can be merged?",
              "choices": [
                "A second person can catch mistakes or suggest improvements before merging",
                "Reviews are purely decorative and have no actual effect",
                "Pull requests are merged automatically with absolutely no review",
                "Requiring review always deletes the proposed changes entirely"
              ],
              "correct": 0,
              "explanation": "A review step lets a second person catch issues or suggest improvements before the changes become part of the main project."
            },
            "bonus": {
              "question": "Which situation describes a typical pull request?",
              "choices": [
                "Proposing a branch to be reviewed and merged",
                "Permanently deleting the main branch without any review",
                "Downloading a completely unrelated project",
                "Renaming your own local computer entirely"
              ],
              "correct": 0,
              "explanation": "Proposing a finished branch for review and merging is exactly what a pull request is meant to do."
            }
          },
          {
            "id": "gitignore",
            "easy": {
              "question": "What is the purpose of a .gitignore file?",
              "choices": [
                "Telling Git which files or folders it should not track",
                "Permanently deleting files from your computer",
                "Listing every command available in Git",
                "Storing your Git username and password"
              ],
              "correct": 0,
              "explanation": "A .gitignore file lists patterns for files and folders that Git should not track or include in commits."
            },
            "hard": {
              "question": "Why might a project's .gitignore file list something like node_modules or a build folder?",
              "choices": [
                "Those folders are large, regenerable, and do not need to be tracked",
                "Listing them in .gitignore guarantees they get committed anyway",
                "Git requires every single file to be tracked with no exceptions",
                "Those folders are always required to be shared with every collaborator"
              ],
              "correct": 0,
              "explanation": "Folders like node_modules are often huge and can be regenerated automatically, so tracking them in Git adds little value."
            },
            "bonus": {
              "question": "Which of these is a good candidate to add to .gitignore?",
              "choices": [
                "A folder of temporary build files generated automatically",
                "A source code file you wrote and want to share with the team",
                "The project's README file explaining how it works",
                "A configuration file everyone on the team needs"
              ],
              "correct": 0,
              "explanation": "Temporary, automatically generated build files are exactly the kind of thing .gitignore is meant to exclude from tracking."
            }
          },
          {
            "id": "stashing",
            "easy": {
              "question": "What does 'git stash' let you do?",
              "choices": [
                "Temporarily set aside uncommitted changes without committing them",
                "Permanently delete all of your uncommitted changes",
                "Create a brand new empty repository",
                "Rename your current branch permanently"
              ],
              "correct": 0,
              "explanation": "Stashing temporarily saves your uncommitted changes aside, letting you switch tasks without committing unfinished work."
            },
            "hard": {
              "question": "Why might a developer use git stash before quickly switching to a different branch?",
              "choices": [
                "It lets them set aside unfinished work without committing it prematurely",
                "Stashing permanently deletes the branch they are switching away from",
                "Switching branches is impossible unless every change is already committed",
                "Stash automatically merges the unfinished work into every other branch"
              ],
              "correct": 0,
              "explanation": "Stashing sets unfinished changes aside cleanly, so a developer can switch branches without committing work that is not ready yet."
            },
            "bonus": {
              "question": "Which situation is a good use for git stash?",
              "choices": [
                "Quickly switching branches while keeping unfinished changes for later",
                "Permanently deleting a feature you no longer want",
                "Publishing a finished project to the public for the first time",
                "Renaming the main branch of a repository"
              ],
              "correct": 0,
              "explanation": "Setting aside unfinished changes to switch branches temporarily is exactly the situation git stash is designed for."
            }
          }
        ]
      },
      {
        "id": "ai-tools-claude-code-deep-dive",
        "title": "Claude Code Deep Dive",
        "icon": "\ud83d\udee0\ufe0f",
        "intro": [
          "This lesson goes deeper into how a coding assistant like Claude Code actually works day to day. By the end, you will understand what plan mode is for, what a subagent is, why permissions get requested for certain actions, what MCP lets an assistant do, and what a hook is.",
          "Plan mode lets an assistant lay out its intended approach for review before any actual changes are made. This is especially useful before a large, complex change, where reviewing the direction first is far cheaper than undoing a wrong one afterward.",
          "A subagent is a separate agent instance the main assistant can delegate a specific piece of work to, like a broad search. Delegating that kind of task keeps the main conversation focused on decisions, rather than cluttered with raw intermediate output.",
          "A coding assistant asks for permission before certain actions because some are risky or hard to reverse, and deserve a human's approval first. Deleting a branch, for example, is far less reversible than simply reading a file, which is why one typically requires permission and the other does not.",
          "MCP, the Model Context Protocol, gives an assistant a standardized way to connect to external tools and data sources, like a company's internal ticketing system. A shared standard means new tools can connect consistently, instead of each one needing its own custom integration.",
          "A hook is custom code configured to run automatically at a specific point in a workflow, like formatting code every time a file is saved. A team might set up a hook to run their test suite after every change, catching problems automatically instead of relying on someone remembering to test manually.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "plan-mode",
            "easy": {
              "question": "What is the general purpose of a 'plan mode' in a coding assistant like Claude Code?",
              "choices": [
                "To lay out an approach for review before any changes are made",
                "To immediately make changes with absolutely no explanation at all",
                "To permanently disable the assistant from making any future changes",
                "To delete the current project before starting any new work"
              ],
              "correct": 0,
              "explanation": "Plan mode lets the assistant propose an approach first, so you can review and approve it before any actual changes happen."
            },
            "hard": {
              "question": "Why might a developer use plan mode before starting a large, complex change?",
              "choices": [
                "It allows reviewing the intended approach before any code is touched",
                "Plan mode makes changes permanent with absolutely no way to review them",
                "Plan mode is only useful for extremely small, trivial changes",
                "Using plan mode guarantees the change will fail every time"
              ],
              "correct": 0,
              "explanation": "Reviewing the intended approach beforehand is especially valuable for large changes, where a wrong direction is costly to undo."
            },
            "bonus": {
              "question": "Which situation is a good fit for using plan mode?",
              "choices": [
                "A complex change where you confirm the approach",
                "Fixing an obvious typo you already understand",
                "Turning off your computer for the night",
                "Checking today's local weather forecast"
              ],
              "correct": 0,
              "explanation": "A complex change benefits most from reviewing the plan first, since the direction matters more than for a trivial fix."
            }
          },
          {
            "id": "subagents",
            "easy": {
              "question": "What is a 'subagent' in the context of an AI coding assistant?",
              "choices": [
                "A separate agent instance handling specific work",
                "A physical robot that assembles computer hardware",
                "A type of computer virus that spreads through subagents",
                "A backup copy of your project saved to disk"
              ],
              "correct": 0,
              "explanation": "A subagent is a separate agent instance the main assistant can delegate a specific task to, often to keep work organized."
            },
            "hard": {
              "question": "Why might an assistant delegate a research task to a subagent instead of doing it directly in the main conversation?",
              "choices": [
                "It keeps the main conversation focused, without cluttering it with raw research",
                "Subagents are physically incapable of completing any task at all",
                "Delegating work always makes a task permanently impossible to finish",
                "The main assistant is never allowed to do any work directly"
              ],
              "correct": 0,
              "explanation": "Offloading exploratory work to a subagent keeps the main conversation focused on decisions, rather than filled with raw search output."
            },
            "bonus": {
              "question": "Which task is a reasonable fit for delegating to a subagent?",
              "choices": [
                "A broad codebase search producing lots of output",
                "Answering a simple yes or no question",
                "Turning off your entire computer",
                "Restarting your entire web browser"
              ],
              "correct": 0,
              "explanation": "A broad search producing lots of intermediate output is exactly the kind of task worth delegating, keeping the main thread clean."
            }
          },
          {
            "id": "permissions",
            "easy": {
              "question": "Why does a coding assistant like Claude Code ask for permission before running certain actions?",
              "choices": [
                "Risky or hard to reverse actions need human approval",
                "Permission prompts are purely decorative and have no real purpose",
                "Asking for permission means no action can ever happen",
                "Permissions only apply to actions that are completely harmless"
              ],
              "correct": 0,
              "explanation": "Risky or hard to reverse actions, like deleting files, benefit from a human checking and approving them before they happen."
            },
            "hard": {
              "question": "Why might deleting a branch require explicit permission, while reading a file usually does not?",
              "choices": [
                "Deleting a branch is harder to reverse than simply reading a file",
                "Reading a file is always more dangerous than deleting anything",
                "Every single action, no matter how small, requires explicit permission",
                "Permissions have no connection to how reversible an action is"
              ],
              "correct": 0,
              "explanation": "The risk and reversibility of an action often determines whether it needs explicit approval, and deleting is far less reversible than reading."
            },
            "bonus": {
              "question": "Which action would most reasonably require explicit permission before proceeding?",
              "choices": [
                "Force pushing over another person's commits",
                "Reading the contents of a single file",
                "Listing the files in a folder",
                "Checking the current git status"
              ],
              "correct": 0,
              "explanation": "Force pushing can permanently overwrite someone else's work, making it exactly the kind of risky, hard to reverse action worth confirming."
            }
          },
          {
            "id": "mcp",
            "easy": {
              "question": "What does MCP generally let an AI assistant do?",
              "choices": [
                "Connect to external tools in a standardized way",
                "Permanently delete its own training data",
                "Physically assemble new computer hardware parts",
                "Replace the need for any programming language entirely"
              ],
              "correct": 0,
              "explanation": "MCP, the Model Context Protocol, gives an assistant a standardized way to connect to external tools and data sources."
            },
            "hard": {
              "question": "Why is having a standardized protocol like MCP useful, compared to every tool having a completely custom integration?",
              "choices": [
                "It lets many tools connect the same consistent way",
                "Standardization means only one single tool can ever be connected",
                "Custom integrations are always simpler than any standardized protocol",
                "A standard protocol prevents any tool from ever being added"
              ],
              "correct": 0,
              "explanation": "A shared standard means new tools can connect in a consistent way, rather than each one needing its own custom integration work."
            },
            "bonus": {
              "question": "Which scenario describes a reasonable use of MCP?",
              "choices": [
                "Connecting an assistant to a company's internal ticketing system",
                "Physically soldering a new circuit board together",
                "Charging a laptop overnight",
                "Printing a document on paper"
              ],
              "correct": 0,
              "explanation": "Connecting an assistant to an external system like a ticketing tool is exactly the kind of integration MCP is designed to support."
            }
          },
          {
            "id": "hooks",
            "easy": {
              "question": "What is a 'hook' in the context of a coding assistant's workflow?",
              "choices": [
                "Custom code that runs automatically at a specific point in the workflow",
                "A physical connector used to charge a laptop",
                "A type of computer virus that hooks into your files",
                "A backup copy of a file stored on a different computer"
              ],
              "correct": 0,
              "explanation": "A hook is custom code configured to run automatically at a specific trigger point, like before or after a certain action."
            },
            "hard": {
              "question": "Why might a team set up a hook to run their test suite automatically after every code change?",
              "choices": [
                "It catches problems immediately, without relying on someone remembering to test manually",
                "Hooks are only able to run once and never again after that",
                "Setting up a hook always disables the ability to run any tests",
                "Hooks can only run before a change is made, never after"
              ],
              "correct": 0,
              "explanation": "An automatic hook removes the risk of someone forgetting to test manually, catching problems right after a change happens."
            },
            "bonus": {
              "question": "Which situation describes a reasonable use for a hook?",
              "choices": [
                "Automatically formatting code every time a file is saved",
                "Manually renaming a single file one time",
                "Turning on a computer for the very first time",
                "Reading a single paragraph of documentation"
              ],
              "correct": 0,
              "explanation": "Automatically formatting code on save is a classic example of a hook running consistently at a specific trigger point."
            }
          }
        ]
      },
      {
        "id": "ai-tools-cloud-deployment",
        "title": "Cloud & Deployment Basics",
        "icon": "\u2601\ufe0f",
        "intro": [
          "This lesson covers the basics of the cloud and deploying software, ideas that come up constantly once code needs to run somewhere beyond your own laptop. By the end, you will understand what the cloud actually is, the difference between running code locally and on a server, what deploying means, what environment variables are for, and what SSH is used for.",
          "The cloud is really just servers, physical computers owned by a company, that you access remotely over the internet. A startup might run its app on cloud servers instead of buying its own hardware, avoiding the upfront cost and ongoing work of maintaining physical machines.",
          "Running code locally means it executes on your own machine, while running it on a server means it runs on a separate, often remote machine that can stay reachable continuously. A website needs to run on a server so visitors can reach it even when the developer's own laptop is closed.",
          "Deploying an app means making a finished, tested version available for real users to actually use. A team might deploy a new version to a small group first, limiting how many people are affected if something turns out to be broken.",
          "Environment variables store configuration values, like an API key, outside the code itself, keeping sensitive details out of the source code. This is safer than hardcoding a key directly, since it reduces the risk of it being accidentally shared or exposed.",
          "SSH lets you securely connect to and control a remote computer over the network. A developer can use SSH to manage a cloud server from anywhere, without ever needing to physically visit where it is stored.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-the-cloud",
            "easy": {
              "question": "What does 'the cloud' actually refer to, in simple terms?",
              "choices": [
                "Servers owned by a company that you access over the internet",
                "A literal cloud in the sky that stores data",
                "A type of computer virus that spreads through weather",
                "A single personal computer sitting under someone's desk"
              ],
              "correct": 0,
              "explanation": "The cloud is really just servers, physical computers owned by a company, that you access remotely over the internet."
            },
            "hard": {
              "question": "Why might a startup choose to run its app on cloud servers instead of buying and maintaining its own physical machines?",
              "choices": [
                "It avoids the upfront cost and ongoing work of managing physical hardware",
                "Cloud servers are always completely free to use with no cost at all",
                "Physical hardware is always faster and cheaper than any cloud service",
                "Cloud servers cannot actually run any real application"
              ],
              "correct": 0,
              "explanation": "Cloud servers let a company rent computing power as needed, avoiding the large upfront cost and maintenance of owning hardware."
            },
            "bonus": {
              "question": "Which of these is an example of using the cloud?",
              "choices": [
                "Hosting a website on a rented cloud server",
                "Saving a file only to your own laptop",
                "Printing a document on paper",
                "Charging a phone with a wall outlet"
              ],
              "correct": 0,
              "explanation": "Hosting a website on a rented remote server is a direct, everyday example of using the cloud."
            }
          },
          {
            "id": "servers-vs-local",
            "easy": {
              "question": "What is the basic difference between running code 'locally' and running it on a 'server'?",
              "choices": [
                "Locally runs on your own machine, a server runs on a remote machine",
                "Locally and on a server always mean the exact same thing",
                "A server can only ever run on your own personal laptop",
                "Running code locally means it runs on every computer at once"
              ],
              "correct": 0,
              "explanation": "Running code locally means it executes on your own machine, while a server runs it on a separate, often remote machine."
            },
            "hard": {
              "question": "Why might a website need to run on a server rather than just on the developer's own laptop?",
              "choices": [
                "A server can stay running and reachable by users at all times",
                "A laptop is always faster than any server at hosting a website",
                "Running code on a server means no one else can ever visit the site",
                "Servers are physically incapable of running any code at all"
              ],
              "correct": 0,
              "explanation": "A server can stay powered on and connected continuously, so visitors can reach the website even when the developer's laptop is off."
            },
            "bonus": {
              "question": "Which situation describes code running on a server, rather than locally?",
              "choices": [
                "A website that stays online and reachable even when your laptop is closed",
                "A script you run once on your own laptop and immediately close",
                "A program that only ever displays something on your own screen",
                "A file you are editing but have not saved yet"
              ],
              "correct": 0,
              "explanation": "Staying reachable independent of your own laptop being open is the hallmark of code running on a server rather than locally."
            }
          },
          {
            "id": "deployment",
            "easy": {
              "question": "What does 'deploying' an app generally mean?",
              "choices": [
                "Making a finished version of the app available for real users",
                "Permanently deleting the app from every computer",
                "Writing the very first line of code for a brand new project",
                "Turning off a computer for the night"
              ],
              "correct": 0,
              "explanation": "Deploying means taking a finished, tested version of an app and making it available for real users to actually use."
            },
            "hard": {
              "question": "Why might a team deploy a new version of their app to a small group of users before releasing it to everyone?",
              "choices": [
                "It limits how many people are affected if something turns out to be broken",
                "Deploying to a small group always breaks the app completely",
                "Every deployment is required to reach every single user at once",
                "Testing with a small group guarantees there can never be any bugs"
              ],
              "correct": 0,
              "explanation": "A smaller initial rollout limits the impact if an unexpected problem shows up, before releasing more broadly to everyone."
            },
            "bonus": {
              "question": "Which situation describes deploying an app?",
              "choices": [
                "Publishing a finished update so real users can start using it",
                "Writing a rough first draft of a single function",
                "Deleting an old, unused file from a project",
                "Renaming a variable inside your own code editor"
              ],
              "correct": 0,
              "explanation": "Publishing a finished update for real users to actually use is exactly what deploying an app means."
            }
          },
          {
            "id": "environment-variables",
            "easy": {
              "question": "What is an 'environment variable' typically used for?",
              "choices": [
                "Storing configuration values, like an API key, outside the code itself",
                "Displaying a webpage's visual design and layout",
                "Permanently deleting a file from a project",
                "Connecting a keyboard to a computer"
              ],
              "correct": 0,
              "explanation": "Environment variables store configuration values, like an API key, separately from the code, so sensitive details are not hardcoded."
            },
            "hard": {
              "question": "Why is storing an API key in an environment variable safer than hardcoding it directly into the source code?",
              "choices": [
                "It keeps the sensitive key out of the shared code",
                "Hardcoding a key always makes an app run faster",
                "Environment variables are visible to absolutely everyone by default",
                "Storing a key anywhere is always equally risky"
              ],
              "correct": 0,
              "explanation": "Keeping the key out of the source code reduces the risk of it accidentally being shared, committed, or exposed publicly."
            },
            "bonus": {
              "question": "Which of these is a good candidate to store in an environment variable, rather than hardcoded in the code?",
              "choices": [
                "A secret API key needed to access an external service",
                "The name of a public function in your own code",
                "A comment explaining what a function does",
                "The title displayed on a webpage"
              ],
              "correct": 0,
              "explanation": "A secret API key is exactly the kind of sensitive value environment variables are meant to keep out of the source code."
            }
          },
          {
            "id": "ssh",
            "easy": {
              "question": "What is SSH generally used for?",
              "choices": [
                "Securely connecting to and controlling a remote computer",
                "Displaying images on a local screen",
                "Permanently deleting files from a hard drive",
                "Charging a laptop's battery"
              ],
              "correct": 0,
              "explanation": "SSH, secure shell, lets you securely connect to and run commands on a remote computer over the network."
            },
            "hard": {
              "question": "Why might a developer use SSH to connect to a cloud server instead of physically visiting the location where it is stored?",
              "choices": [
                "SSH lets them securely control the server remotely from anywhere",
                "SSH requires physically standing next to the server at all times",
                "Cloud servers cannot be accessed through any remote connection",
                "SSH only works if the developer is in the exact same building"
              ],
              "correct": 0,
              "explanation": "SSH provides secure remote access, meaning a developer can manage a server from anywhere without ever visiting it physically."
            },
            "bonus": {
              "question": "Which task would typically involve using SSH?",
              "choices": [
                "Logging into a remote server to run commands",
                "Printing a document on a local printer",
                "Charging a phone with a USB cable",
                "Adjusting your monitor's screen brightness level"
              ],
              "correct": 0,
              "explanation": "Logging into a remote server to run commands is a classic, everyday use of SSH."
            }
          }
        ]
      },
      {
        "id": "ai-tools-regex-basics",
        "title": "Regular Expressions Basics",
        "icon": "\ud83d\udd0e",
        "intro": [
          "This lesson covers regular expressions, a compact way to describe patterns for searching and matching text. By the end, you will understand what a regex is used for, what a character class is, what a quantifier does, what an anchor does, and what a capture group lets you do.",
          "A regular expression, or regex, describes a pattern for searching, matching, or extracting specific text within a larger body of text. A developer might use a regex instead of searching for one exact word, since a regex can match a whole family of similar patterns, like any email address.",
          "A character class, written like [0-9], matches any single character from a specified set or range. Writing [a-zA-Z] compactly represents every upper and lowercase letter, without needing to list each individual letter one by one.",
          "A quantifier controls how many times the preceding part of a pattern can repeat, so a plus sign means one or more. The pattern digit plus can match a whole number like 42, while a digit with no quantifier only matches a single digit.",
          "An anchor like the caret symbol ties a match to a specific position, such as the very beginning of the text. Using both a caret and a dollar sign together can validate that an entire input, like a username, matches the pattern from start to end.",
          "A capture group, written with parentheses, lets you extract a specific matched portion of a pattern separately from the rest. Wrapping just the area code of a phone number in parentheses, for example, lets you retrieve that specific part on its own.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-regex",
            "easy": {
              "question": "What is a regular expression, or regex, used for?",
              "choices": [
                "Describing a pattern to search for or match within text",
                "Permanently deleting text from a file",
                "Displaying an image on a screen",
                "Connecting a computer to a printer"
              ],
              "correct": 0,
              "explanation": "A regular expression describes a pattern, letting you search for, match, or extract specific text within a larger body of text."
            },
            "hard": {
              "question": "Why might a developer use a regex instead of searching for one exact fixed word?",
              "choices": [
                "A regex can match a whole family of similar patterns",
                "Regex can only ever match a single exact word",
                "Fixed word searches are always more powerful",
                "Regular expressions cannot search inside any text"
              ],
              "correct": 0,
              "explanation": "A regex can describe a flexible pattern, like any email address, rather than being limited to one single fixed word."
            },
            "bonus": {
              "question": "Which task is a good fit for a regular expression?",
              "choices": [
                "Finding every phone number formatted a certain way",
                "Turning off a computer for the night",
                "Charging a phone's battery",
                "Choosing a desktop wallpaper"
              ],
              "correct": 0,
              "explanation": "Finding every instance of a pattern, like a phone number format, is exactly the kind of task regular expressions handle well."
            }
          },
          {
            "id": "character-classes",
            "easy": {
              "question": "What does a character class, like [0-9], represent in a regex?",
              "choices": [
                "Any single character within that specified range",
                "An exact, fixed word that never changes",
                "A file extension used for saving documents",
                "A specific color displayed on a screen"
              ],
              "correct": 0,
              "explanation": "A character class matches any one character from the specified set, so [0-9] matches any single digit."
            },
            "hard": {
              "question": "Why might a regex use [a-zA-Z] instead of listing every individual letter?",
              "choices": [
                "It compactly represents every upper and lowercase letter",
                "Listing letters individually is required by every regex",
                "Character classes cannot represent more than one letter",
                "This pattern only matches the exact letters a and z"
              ],
              "correct": 0,
              "explanation": "A range like a through z compactly represents every letter in that range, without needing to list each one separately."
            },
            "bonus": {
              "question": "Which single character would the pattern [0-9] match?",
              "choices": [
                "7",
                "the letter A",
                "a blank space",
                "the symbol @"
              ],
              "correct": 0,
              "explanation": "7 is a digit between 0 and 9, which is exactly what the character class [0-9] is defined to match."
            }
          },
          {
            "id": "quantifiers",
            "easy": {
              "question": "What does a quantifier, like the plus sign in a regex, control?",
              "choices": [
                "How many times the preceding pattern part can repeat",
                "The color used to highlight a match",
                "The exact file where the regex is saved",
                "The speed at which the search runs"
              ],
              "correct": 0,
              "explanation": "A quantifier controls repetition, so plus means one or more of whatever came directly before it in the pattern."
            },
            "hard": {
              "question": "Why might the pattern digit plus match 42, while a plain digit only matches one digit?",
              "choices": [
                "Plus allows one or more digits, no quantifier means exactly one",
                "Quantifiers have no effect on how many characters match",
                "A digit with no quantifier matches unlimited digits",
                "The plus sign means the pattern matches zero characters"
              ],
              "correct": 0,
              "explanation": "Without a quantifier, a pattern matches exactly once, while a plus sign allows it to repeat one or more times."
            },
            "bonus": {
              "question": "Which of these would the pattern digit plus successfully match?",
              "choices": [
                "12345",
                "hello",
                "a blank space",
                "the symbol @"
              ],
              "correct": 0,
              "explanation": "12345 is one or more digits in a row, which is exactly what the digit plus pattern is built to match."
            }
          },
          {
            "id": "anchors",
            "easy": {
              "question": "What does the caret symbol typically represent at the start of a regex pattern?",
              "choices": [
                "It anchors the match to the very beginning of the text",
                "It matches absolutely any character at all",
                "It permanently deletes the rest of the pattern",
                "It means the pattern should be entirely ignored"
              ],
              "correct": 0,
              "explanation": "The caret anchors a pattern to the start of the text, requiring the match to begin right at that position."
            },
            "hard": {
              "question": "Why might a regex use both a caret and a dollar sign together to validate a whole username?",
              "choices": [
                "It ensures the whole input matches from start to end",
                "Anchors only work in the exact middle of text",
                "Using both symbols together always makes the pattern fail",
                "Anchors have no real effect on what a pattern matches"
              ],
              "correct": 0,
              "explanation": "Anchoring both the start and end ensures the entire input matches the pattern, not just part of it somewhere inside."
            },
            "bonus": {
              "question": "Which symbol anchors a regex match to the end of the text?",
              "choices": [
                "The dollar sign",
                "The caret symbol",
                "The plus sign",
                "An opening bracket"
              ],
              "correct": 0,
              "explanation": "The dollar sign anchors a match to the end of the text, the counterpart to the caret anchoring the start."
            }
          },
          {
            "id": "capture-groups",
            "easy": {
              "question": "What does a capture group, written with parentheses, let you do in a regex?",
              "choices": [
                "Extract a specific matched portion separately",
                "Permanently delete the matched text",
                "Change the color of matched text on screen",
                "Slow down how quickly the pattern searches"
              ],
              "correct": 0,
              "explanation": "A capture group, marked with parentheses, lets you pull out a specific part of a match to use separately."
            },
            "hard": {
              "question": "Why might a regex use a capture group around just the area code in a phone number pattern?",
              "choices": [
                "It lets you extract just the area code from each match",
                "Capture groups always delete the text they surround",
                "Parentheses in a regex are purely decorative",
                "A capture group prevents that part from matching anything"
              ],
              "correct": 0,
              "explanation": "Wrapping just the area code in parentheses lets you retrieve that specific portion separately from the full matched number."
            },
            "bonus": {
              "question": "Which situation shows a capture group being useful?",
              "choices": [
                "Extracting the username portion from full email addresses",
                "Turning off a computer for the night",
                "Charging a phone with a USB cable",
                "Choosing a font for a document"
              ],
              "correct": 0,
              "explanation": "Extracting a specific portion, like a username, from a larger match is exactly what a capture group is designed for."
            }
          }
        ]
      },
      {
        "id": "ai-markdown-documentation",
        "title": "Markdown & Documentation Basics",
        "icon": "\ud83d\udcdd",
        "intro": [
          "This lesson covers Markdown, the lightweight formatting language used across READMEs, chats with AI assistants, and countless documentation sites. By the end, you will understand headings, emphasis, lists, code blocks, and links.",
          "Headings in Markdown are created with one or more pound signs at the start of a line, where more pound signs mean a smaller heading level. A single pound sign makes the largest, top level heading on a page.",
          "Emphasis lets you mark text as bold or italic using symbols like asterisks around a word or phrase. Double asterisks produce bold text, while single asterisks produce italic text.",
          "Lists come in two main flavors, unordered lists using a dash or asterisk before each item, and ordered lists using numbers. Both make it easy to present several related items clearly.",
          "Code blocks wrap text in triple backticks, which displays the content in a fixed width font and preserves its exact formatting. This is essential for showing commands or code without them being reformatted.",
          "Links use a specific two part syntax, square brackets around the visible text followed immediately by parentheses containing the actual web address. This turns plain text into something a reader can click.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "headings",
            "easy": {
              "question": "How do you create a heading in Markdown?",
              "choices": [
                "Starting a line with one or more pound signs",
                "Wrapping text in triple backticks",
                "Placing asterisks before and after a word",
                "Adding parentheses after some bracketed text"
              ],
              "correct": 0,
              "explanation": "Markdown headings are created by starting a line with one or more pound signs before the heading text."
            },
            "hard": {
              "question": "Why does using more pound signs produce a smaller heading?",
              "choices": [
                "Markdown maps more pound signs to a deeper, smaller heading level",
                "More pound signs always create the single largest possible heading",
                "Pound signs actually have no connection to heading size at all",
                "Heading size is only controlled by how much text follows the signs"
              ],
              "correct": 0,
              "explanation": "Markdown treats additional pound signs as indicating a deeper heading level, which renders as visually smaller text."
            },
            "bonus": {
              "question": "Which line correctly writes a top level, largest heading?",
              "choices": [
                "# Getting Started",
                "### Getting Started",
                "**Getting Started**",
                "[Getting Started](start)"
              ],
              "correct": 0,
              "explanation": "A single pound sign followed by text creates the largest, top level heading in Markdown."
            }
          },
          {
            "id": "emphasis",
            "easy": {
              "question": "How do you make text bold in Markdown?",
              "choices": [
                "Wrapping the text in double asterisks",
                "Wrapping the text in triple backticks",
                "Starting a line with a pound sign",
                "Placing the text inside square brackets"
              ],
              "correct": 0,
              "explanation": "Double asterisks surrounding a word or phrase render that text as bold in Markdown."
            },
            "hard": {
              "question": "Why might a single asterisk around text produce italics instead of bold?",
              "choices": [
                "Markdown reserves double asterisks specifically for bold text instead",
                "Single asterisks are never actually used for any kind of emphasis",
                "Italics require triple backticks rather than any asterisks at all",
                "Bold and italic text always use the exact same asterisk syntax"
              ],
              "correct": 0,
              "explanation": "Markdown distinguishes single asterisks as italics and reserves double asterisks for bold, giving two separate styles."
            },
            "bonus": {
              "question": "Which line correctly renders the word 'urgent' in bold?",
              "choices": [
                "This is **urgent**",
                "This is *urgent*",
                "This is # urgent",
                "This is [urgent]"
              ],
              "correct": 0,
              "explanation": "Wrapping urgent in double asterisks renders it as bold text in Markdown."
            }
          },
          {
            "id": "lists",
            "easy": {
              "question": "Which symbol commonly starts an item in an unordered Markdown list?",
              "choices": [
                "A dash",
                "A pound sign",
                "A backtick",
                "A closing parenthesis"
              ],
              "correct": 0,
              "explanation": "An unordered list item typically starts with a dash or asterisk followed by the item text."
            },
            "hard": {
              "question": "Why might an ordered list use numbers instead of dashes?",
              "choices": [
                "Numbers indicate a specific sequence or ranked order among the items",
                "Numbers and dashes always render identically in every Markdown list",
                "Ordered lists never actually use numbers at the start of items",
                "Numbers are reserved exclusively for headings rather than lists"
              ],
              "correct": 0,
              "explanation": "Numbers signal that the items follow a meaningful sequence, which is exactly what an ordered list conveys."
            },
            "bonus": {
              "question": "Which snippet correctly writes an ordered list of two steps?",
              "choices": [
                "1. Open the file\n2. Save the file",
                "- Open the file\n- Save the file",
                "# Open the file\n# Save the file",
                "**Open the file** **Save the file**"
              ],
              "correct": 0,
              "explanation": "Numbering each line in sequence is how Markdown produces a properly ordered list."
            }
          },
          {
            "id": "code-blocks",
            "easy": {
              "question": "What do triple backticks create in Markdown?",
              "choices": [
                "A code block that preserves exact formatting",
                "A bold, italicized heading at the top of a page",
                "A numbered list of several related items",
                "A clickable link pointing to a web address"
              ],
              "correct": 0,
              "explanation": "Triple backticks wrap text in a code block, displaying it in a fixed width font with formatting preserved."
            },
            "hard": {
              "question": "Why are code blocks important when sharing a terminal command in documentation?",
              "choices": [
                "They preserve exact spacing and characters without reformatting",
                "Code blocks always delete any command placed inside them",
                "Terminal commands cannot be displayed using Markdown at all",
                "Code blocks convert commands into clickable links automatically"
              ],
              "correct": 0,
              "explanation": "A code block keeps a command's exact characters and spacing intact, which matters since commands must be copied precisely."
            },
            "bonus": {
              "question": "Which snippet correctly displays 'ls -la' as a code block?",
              "choices": [
                "```\nls -la\n```",
                "**ls -la**",
                "# ls -la",
                "[ls -la](terminal)"
              ],
              "correct": 0,
              "explanation": "Wrapping ls -la in triple backticks displays it as a preserved, fixed width code block."
            }
          },
          {
            "id": "links",
            "easy": {
              "question": "What is the correct syntax for a Markdown link?",
              "choices": [
                "Square brackets for text, followed by parentheses for the address",
                "Parentheses for text, followed by square brackets for the address",
                "Double asterisks around the entire link and address together",
                "A pound sign placed directly before the web address"
              ],
              "correct": 0,
              "explanation": "A Markdown link uses square brackets around the visible text, followed immediately by parentheses containing the address."
            },
            "hard": {
              "question": "Why does a Markdown link separate visible text from the actual address?",
              "choices": [
                "It lets a short, readable label point to a longer, less readable address",
                "Markdown requires every address to be displayed exactly as written",
                "Separating the two makes the link impossible to actually click",
                "Visible text and addresses must always be identical to each other"
              ],
              "correct": 0,
              "explanation": "Separating the label from the address lets a short, readable phrase stand in for an otherwise long or awkward web address."
            },
            "bonus": {
              "question": "Which snippet correctly links the text 'documentation' to a page called docs.html?",
              "choices": [
                "[documentation](docs.html)",
                "(documentation)[docs.html]",
                "**documentation**(docs.html)",
                "# documentation docs.html"
              ],
              "correct": 0,
              "explanation": "Square brackets around the visible text followed by parentheses around the address is the correct Markdown link syntax."
            }
          }
        ]
      },
      {
        "id": "ai-prompt-engineering",
        "title": "Prompt Engineering Patterns",
        "icon": "\ud83c\udfaf",
        "intro": [
          "This lesson covers prompt engineering, the practice of writing instructions that help an AI assistant produce the response you actually want. By the end, you will understand being specific, giving context, providing examples, breaking down tasks, and iterating on a prompt.",
          "Being specific means clearly stating exactly what you want, rather than leaving the assistant to guess your intent from a vague request. A specific prompt narrows down the range of reasonable responses considerably.",
          "Giving context means sharing relevant background the assistant would otherwise have no way to know, like the audience for a piece of writing or the goal behind a task. Context helps the response actually fit your real situation.",
          "Providing examples shows the assistant the exact format, style, or tone you want, rather than only describing it in words. A good example often communicates a preference faster than an explanation ever could.",
          "Breaking down tasks means splitting a big, complex request into smaller, clearly defined steps. This tends to produce more accurate, focused results than asking for everything all at once in a single request.",
          "Iterating on a prompt means treating your first attempt as a draft, then refining your wording based on the response you actually get back. Few effective prompts are perfect on the very first try.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "being-specific",
            "easy": {
              "question": "What does being specific in a prompt generally involve?",
              "choices": [
                "Clearly stating exactly what you want instead of leaving it vague",
                "Leaving out every important detail so the assistant can guess freely",
                "Writing the shortest possible prompt regardless of clarity",
                "Avoiding any mention of what the actual goal of the request is"
              ],
              "correct": 0,
              "explanation": "Being specific means clearly stating your actual goal, rather than leaving the assistant to guess your intent."
            },
            "hard": {
              "question": "Why does a vague prompt tend to produce a less useful response?",
              "choices": [
                "It leaves the assistant to guess among many reasonable interpretations",
                "Vague prompts always produce the exact same response as specific ones",
                "Assistants ignore vague prompts entirely and produce no response",
                "Specificity has no real effect on the quality of a generated response"
              ],
              "correct": 0,
              "explanation": "A vague prompt leaves room for many different reasonable interpretations, so the response may not match what you actually wanted."
            },
            "bonus": {
              "question": "Which prompt is the more specific request?",
              "choices": [
                "Write a 3 paragraph summary of this article for a beginner audience",
                "Write something about this article for whoever might read it",
                "Tell me about this in whatever way feels right to you",
                "Summarize this however you think is probably best here"
              ],
              "correct": 0,
              "explanation": "Stating the length, format, and audience makes this prompt clearly more specific than the vague alternatives."
            }
          },
          {
            "id": "giving-context",
            "easy": {
              "question": "What does giving context in a prompt generally involve?",
              "choices": [
                "Sharing relevant background the assistant otherwise would not know",
                "Removing every detail about the audience or goal of a task",
                "Writing a prompt with absolutely no explanation of any kind",
                "Asking the assistant to guess your intended audience"
              ],
              "correct": 0,
              "explanation": "Giving context means sharing background information, like the audience or purpose, that the assistant has no other way to know."
            },
            "hard": {
              "question": "Why might mentioning your audience improve a writing request?",
              "choices": [
                "It helps the assistant match tone and complexity to that audience",
                "Audience information always makes a response less accurate overall",
                "Assistants ignore any audience information included in a prompt",
                "Tone and complexity never actually depend on the intended audience"
              ],
              "correct": 0,
              "explanation": "Knowing the audience lets the assistant tailor tone, vocabulary, and complexity to fit who will actually read the response."
            },
            "bonus": {
              "question": "Which prompt provides the most useful context?",
              "choices": [
                "Explain photosynthesis for a curious 8 year old, using a garden as an example",
                "Explain photosynthesis in whatever way you think makes sense",
                "Tell me about plants in general, however you'd like to start",
                "Give me some information about this topic, any angle is fine"
              ],
              "correct": 0,
              "explanation": "Specifying the audience and a helpful example gives the assistant real context to tailor an appropriate, clear response."
            }
          },
          {
            "id": "providing-examples",
            "easy": {
              "question": "What is one benefit of providing an example inside a prompt?",
              "choices": [
                "It shows the exact format, style, or tone you want directly",
                "Examples always confuse an assistant more than a plain description",
                "Providing an example removes the need to state any actual goal",
                "Examples are only useful when writing code and never plain text"
              ],
              "correct": 0,
              "explanation": "An example can demonstrate format, style, or tone more clearly and quickly than trying to describe it in words alone."
            },
            "hard": {
              "question": "Why might a good example communicate a preference faster than a written explanation?",
              "choices": [
                "It shows the desired result directly instead of describing it abstractly",
                "Examples always take longer to write than a full explanation would",
                "Explanations are always clearer than any example could ever be",
                "Assistants are unable to learn a style from a given example"
              ],
              "correct": 0,
              "explanation": "Showing the actual desired output directly is often a faster, more precise way to communicate a preference than description alone."
            },
            "bonus": {
              "question": "Which prompt best uses an example to set expectations?",
              "choices": [
                "Write a product description like this: 'Sleek, durable, built to last.'",
                "Write a product description in whatever style feels appropriate",
                "Describe a product using any tone or format you prefer",
                "Tell me about this product in your own preferred way"
              ],
              "correct": 0,
              "explanation": "Including a sample phrase shows the assistant the exact tone and style you are aiming for in the final description."
            }
          },
          {
            "id": "breaking-down-tasks",
            "easy": {
              "question": "What does breaking down a task in a prompt generally involve?",
              "choices": [
                "Splitting a large, complex request into smaller, defined steps",
                "Combining every possible request into one enormous single prompt",
                "Removing all steps so the assistant handles everything at once",
                "Avoiding any mention of the individual steps involved in a task"
              ],
              "correct": 0,
              "explanation": "Breaking down a task means splitting a big request into smaller, clearly defined steps rather than one giant ask."
            },
            "hard": {
              "question": "Why might breaking a big request into steps produce more accurate results?",
              "choices": [
                "Smaller, focused steps are easier for the assistant to handle carefully",
                "Splitting a request always produces a slower, less accurate response",
                "Assistants perform worse when a task is broken into smaller steps",
                "A single giant request always outperforms several smaller ones"
              ],
              "correct": 0,
              "explanation": "Focusing on one smaller step at a time tends to produce more careful, accurate results than one massive combined request."
            },
            "bonus": {
              "question": "Which prompt best demonstrates breaking down a task?",
              "choices": [
                "First outline the article, then write the introduction, then the body",
                "Write a whole article about anything you want right now",
                "Just write something good, whatever that means to you",
                "Handle this entire project for me from start to finish"
              ],
              "correct": 0,
              "explanation": "Splitting the work into an outline, then introduction, then body is a clear example of breaking a task into smaller steps."
            }
          },
          {
            "id": "iterating-on-prompts",
            "easy": {
              "question": "What does iterating on a prompt generally mean?",
              "choices": [
                "Treating your first attempt as a draft and refining it afterward",
                "Never changing a prompt once it has been written and submitted",
                "Writing the exact same prompt repeatedly with no changes at all",
                "Deleting a prompt entirely rather than making further use of it"
              ],
              "correct": 0,
              "explanation": "Iterating means treating an initial prompt as a starting draft, then refining the wording based on the response received."
            },
            "hard": {
              "question": "Why is it common for an effective prompt to require more than one attempt?",
              "choices": [
                "The first version may reveal gaps in specificity or missing context",
                "Every prompt is always perfect on its very first attempt",
                "Assistants never actually respond differently to different wording",
                "Iterating on a prompt always makes the final result worse"
              ],
              "correct": 0,
              "explanation": "A first attempt often reveals what was missing or ambiguous, which is exactly what a refined follow up prompt can address."
            },
            "bonus": {
              "question": "Which situation best demonstrates iterating on a prompt?",
              "choices": [
                "Adjusting a prompt after noticing the reply was too technical for the audience",
                "Submitting the exact same prompt over and over with no changes",
                "Giving up entirely after receiving a single unsatisfying reply",
                "Refusing to read a response before writing a new prompt"
              ],
              "correct": 0,
              "explanation": "Noticing a mismatch and adjusting the prompt accordingly is a direct, practical example of iterating toward a better result."
            }
          }
        ]
      },
      {
        "id": "ai-model-basics",
        "title": "AI Model Basics",
        "icon": "\ud83e\udde0",
        "intro": [
          "This lesson covers the basics of how AI language models work, the systems behind assistants like Claude. By the end, you will understand training, tokens, context windows, temperature, and hallucination.",
          "Training is the process where a model learns patterns from enormous amounts of text, adjusting itself to better predict what comes next. This process happens once, well before the model is ever used to answer questions.",
          "Tokens are the small chunks of text, often pieces of words, that a model actually reads and generates one at a time. A single word can sometimes be split into more than one token.",
          "A context window is the total amount of text a model can consider at once, including your messages and its own prior replies. Once a conversation exceeds this limit, older content may no longer be visible to the model.",
          "Temperature is a setting that controls how random or predictable a model's word choices are during generation. A lower temperature produces more focused, consistent answers, while a higher one produces more varied answers.",
          "Hallucination describes when a model confidently states something false or made up, without any actual basis in fact. This happens because a model generates plausible sounding text, which is not the same as verified truth.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "training",
            "easy": {
              "question": "What happens during a model's training process?",
              "choices": [
                "It learns patterns from large amounts of text data",
                "It permanently deletes all of its prior programming",
                "It physically connects to every computer on the internet",
                "It waits idly for a person to type a question"
              ],
              "correct": 0,
              "explanation": "Training is the process where a model learns patterns from large amounts of text to better predict language."
            },
            "hard": {
              "question": "Why does training happen before a model is ever used to answer questions?",
              "choices": [
                "The model needs learned patterns in place before it can respond well",
                "Training only ever happens after every single question is answered",
                "Models require no preparation of any kind before being used",
                "Questions asked by users are what actually train a model live"
              ],
              "correct": 0,
              "explanation": "A model needs the patterns learned during training already in place in order to generate reasonable responses to new questions."
            },
            "bonus": {
              "question": "Which of these best describes what training data generally is?",
              "choices": [
                "A large collection of text the model learns patterns from",
                "A single sentence written by one person right before a chat",
                "A physical component installed inside a computer's hardware",
                "A list of passwords the model uses to unlock features"
              ],
              "correct": 0,
              "explanation": "Training data is the large body of text a model analyzes and learns patterns from before it is ever deployed."
            }
          },
          {
            "id": "tokens",
            "easy": {
              "question": "What is a 'token' in the context of an AI language model?",
              "choices": [
                "A small chunk of text the model reads or generates",
                "A physical key required to unlock a locked computer",
                "A type of virus that can infect a text file",
                "A unit of electricity measured inside a computer chip"
              ],
              "correct": 0,
              "explanation": "A token is a small piece of text, often part of a word, that a model processes one unit at a time."
            },
            "hard": {
              "question": "Why might a single word sometimes be split into more than one token?",
              "choices": [
                "Uncommon or complex words may be broken into smaller text pieces",
                "Every word is always represented as exactly one single token",
                "Tokens can only ever represent entire complete sentences at once",
                "Splitting words into tokens never actually happens in practice"
              ],
              "correct": 0,
              "explanation": "Longer or less common words are often broken into multiple smaller pieces, each becoming its own individual token."
            },
            "bonus": {
              "question": "Which scenario best illustrates how tokens relate to text length?",
              "choices": [
                "A longer message is generally broken into more individual tokens",
                "A longer message always produces exactly one single token total",
                "Token count has no real relationship to a message's length",
                "Shorter messages always contain more tokens than longer ones"
              ],
              "correct": 0,
              "explanation": "Since tokens are small chunks of text, a longer message naturally breaks down into a greater number of tokens."
            }
          },
          {
            "id": "context-windows",
            "easy": {
              "question": "What does a model's 'context window' refer to?",
              "choices": [
                "The total amount of text it can consider at once",
                "The physical size of the screen displaying its answers",
                "A window used to close and reopen a chat application",
                "The number of separate chats a person can open at once"
              ],
              "correct": 0,
              "explanation": "The context window is the total amount of text, including messages and replies, a model can consider at one time."
            },
            "hard": {
              "question": "Why might older messages become invisible to a model in a very long conversation?",
              "choices": [
                "The conversation may exceed the model's fixed context window limit",
                "Models are able to remember an unlimited amount of prior conversation",
                "Context windows only ever apply to the very first message sent",
                "Older messages are always prioritized over newer ones by a model"
              ],
              "correct": 0,
              "explanation": "Once a conversation grows beyond the context window's limit, the oldest content may no longer be visible to the model."
            },
            "bonus": {
              "question": "Which situation would most likely be affected by a small context window?",
              "choices": [
                "Referencing a detail mentioned very early in an extremely long chat",
                "Asking a single short question in a brand new conversation",
                "Requesting the current date from within a short chat",
                "Asking for a one sentence definition of a common word"
              ],
              "correct": 0,
              "explanation": "A very long chat referencing something from far earlier is the scenario most likely to run into a context window's limits."
            }
          },
          {
            "id": "temperature",
            "easy": {
              "question": "What does the 'temperature' setting generally control in a model?",
              "choices": [
                "How random or predictable its word choices are during generation",
                "The literal physical temperature of the computer running the model",
                "How many total tokens a model is allowed to read",
                "Whether a model is connected to the internet or not"
              ],
              "correct": 0,
              "explanation": "Temperature controls how random versus predictable a model's word choices are while it generates a response."
            },
            "hard": {
              "question": "Why might a lower temperature setting be preferred for a factual, precise task?",
              "choices": [
                "It produces more focused, consistent, and predictable responses",
                "Lower temperature always produces wildly random, inconsistent answers",
                "Temperature settings have no actual effect on a model's output",
                "Higher temperature always produces the most accurate factual answers"
              ],
              "correct": 0,
              "explanation": "A lower temperature favors more predictable, focused word choices, which suits tasks that need precise, consistent answers."
            },
            "bonus": {
              "question": "Which task would most benefit from a higher temperature setting?",
              "choices": [
                "Brainstorming several creative and varied story ideas",
                "Calculating a precise mathematical sum with one correct answer",
                "Looking up a specific fact with only one correct value",
                "Following a strict, exact step by step legal procedure"
              ],
              "correct": 0,
              "explanation": "Creative brainstorming benefits from varied, less predictable output, which is exactly what a higher temperature setting encourages."
            }
          },
          {
            "id": "hallucination",
            "easy": {
              "question": "What does 'hallucination' mean in the context of an AI model?",
              "choices": [
                "Confidently stating something false or made up as if it were true",
                "A model refusing to answer any question at all",
                "A model automatically correcting every factual mistake it makes",
                "A visual glitch that appears on a computer's physical screen"
              ],
              "correct": 0,
              "explanation": "Hallucination refers to a model confidently presenting false or fabricated information as though it were accurate."
            },
            "hard": {
              "question": "Why can a model hallucinate confidently sounding but false information?",
              "choices": [
                "It generates plausible sounding text, which is not the same as verified fact",
                "Models are physically incapable of producing any incorrect text at all",
                "Hallucination only ever happens when a model is explicitly asked to lie",
                "Every sentence a model generates has already been fact checked"
              ],
              "correct": 0,
              "explanation": "A model generates text that sounds plausible based on learned patterns, which is different from confirming that the text is actually true."
            },
            "bonus": {
              "question": "Which situation best illustrates a model hallucinating?",
              "choices": [
                "Confidently citing a book title and author that do not actually exist",
                "Correctly stating a well known, verifiable historical date",
                "Saying it does not know the answer to a question",
                "Accurately summarizing a document it was actually given"
              ],
              "correct": 0,
              "explanation": "Confidently inventing a book that does not exist is a clear, classic example of a model hallucinating false information."
            }
          }
        ]
      },
      {
        "id": "ai-vector-databases",
        "title": "Vector Databases & Embeddings Basics",
        "icon": "\ud83e\uddee",
        "intro": [
          "This lesson covers embeddings and vector databases, tools that let AI systems understand and search for meaning rather than exact words. By the end, you will understand what an embedding is, similarity search, why vector databases exist, retrieval augmented generation, and use cases for embeddings.",
          "An embedding is a list of numbers that represents the meaning of a piece of text, generated by a model trained to capture semantic content. Texts with similar meaning end up with embeddings that are numerically close to each other.",
          "Similarity search compares embeddings to find pieces of text that are close in meaning, even if they do not share any exact words. This lets a system find genuinely relevant results that a simple keyword search would miss entirely.",
          "Vector databases exist because searching through embeddings efficiently requires specialized storage and indexing, different from a typical database built for exact matches. They allow fast similarity search across millions of embeddings.",
          "Retrieval augmented generation combines a similarity search step with a language model, first retrieving relevant text, then having the model generate an answer using that retrieved information. This helps a model answer using facts beyond what it originally learned.",
          "Common use cases for embeddings include searching documentation by meaning, recommending similar items, and detecting duplicate or related content. Any task involving comparing meaning rather than exact text tends to benefit from embeddings.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-an-embedding",
            "easy": {
              "question": "What is an 'embedding', in the context of AI systems?",
              "choices": [
                "A list of numbers representing the meaning of a piece of text",
                "A physical microchip embedded inside a computer's motherboard",
                "A single word copied directly from a larger document",
                "A password required to access a protected database"
              ],
              "correct": 0,
              "explanation": "An embedding is a list of numbers, generated by a model, that represents the meaning of a piece of text."
            },
            "hard": {
              "question": "Why do two texts with similar meaning end up with similar embeddings?",
              "choices": [
                "The model generating embeddings is trained to capture semantic content",
                "Embeddings are assigned completely at random with no real pattern",
                "Similar meaning always produces completely unrelated numeric embeddings",
                "Embeddings only ever represent the exact spelling of a word"
              ],
              "correct": 0,
              "explanation": "Since embeddings are built to capture meaning, texts with related content naturally end up numerically close to each other."
            },
            "bonus": {
              "question": "Which pair of phrases would likely produce embeddings that are close together?",
              "choices": [
                "'a happy dog' and 'a joyful puppy'",
                "'a happy dog' and 'a quarterly tax report'",
                "'a happy dog' and 'the periodic table'",
                "'a happy dog' and 'an empty parking lot'"
              ],
              "correct": 0,
              "explanation": "These two phrases share very similar meaning, so a model trained to capture semantic content would embed them close together."
            }
          },
          {
            "id": "similarity-search",
            "easy": {
              "question": "What does similarity search generally look for?",
              "choices": [
                "Text that is close in meaning, even without shared exact words",
                "Text that shares the exact same file size as a query",
                "Text located in the same physical folder as a query",
                "Text written in the same specific font as a query"
              ],
              "correct": 0,
              "explanation": "Similarity search compares embeddings to find text that is close in meaning, regardless of whether exact words match."
            },
            "hard": {
              "question": "Why might similarity search find results that a keyword search would miss?",
              "choices": [
                "It matches based on meaning rather than requiring identical wording",
                "Similarity search only ever matches text with identical exact spelling",
                "Keyword search always finds more relevant results than similarity search",
                "Meaning has no real connection to how similarity search actually works"
              ],
              "correct": 0,
              "explanation": "Since similarity search compares meaning rather than literal wording, it can surface relevant results that share no exact words at all."
            },
            "bonus": {
              "question": "Which scenario shows similarity search working as intended?",
              "choices": [
                "Finding an article about 'car maintenance' when searching for 'auto repair'",
                "Finding only articles containing the exact phrase 'car maintenance'",
                "Returning a completely unrelated recipe for a search about car repair",
                "Finding no results at all for any search query submitted"
              ],
              "correct": 0,
              "explanation": "Matching 'auto repair' to an article about 'car maintenance' shows the system recognizing similar meaning despite different wording."
            }
          },
          {
            "id": "why-vector-databases",
            "easy": {
              "question": "Why do vector databases exist as a distinct kind of tool?",
              "choices": [
                "Searching embeddings efficiently needs specialized storage and indexing",
                "Regular databases are already perfectly suited to searching embeddings",
                "Vector databases exist only to store plain, unformatted text files",
                "Embeddings never actually require any kind of storage system at all"
              ],
              "correct": 0,
              "explanation": "Vector databases exist because efficiently searching through embeddings requires specialized indexing that regular databases were not built for."
            },
            "hard": {
              "question": "Why might a typical database built for exact matches struggle with embeddings?",
              "choices": [
                "It is not designed to efficiently compare numeric closeness in meaning",
                "Typical databases are always faster at similarity search than vector databases",
                "Exact match databases were specifically designed for embedding comparisons",
                "Embeddings and exact text values are handled identically by any database"
              ],
              "correct": 0,
              "explanation": "A database designed for exact matches is not built to efficiently compare the numeric closeness that similarity search depends on."
            },
            "bonus": {
              "question": "Which task would most benefit from using a vector database?",
              "choices": [
                "Searching millions of documents by meaning instead of exact wording",
                "Looking up a single record using its exact unique ID number",
                "Storing a company's official name and street address",
                "Recording the exact timestamp of a single login event"
              ],
              "correct": 0,
              "explanation": "Searching millions of documents by meaning is exactly the large scale similarity search task vector databases are built for."
            }
          },
          {
            "id": "retrieval-augmented-generation",
            "easy": {
              "question": "What does retrieval augmented generation combine?",
              "choices": [
                "A similarity search step with a language model generating an answer",
                "Two entirely separate language models with no shared information",
                "A physical keyboard with a computer's internal storage drive",
                "A password manager with a standard web browser"
              ],
              "correct": 0,
              "explanation": "Retrieval augmented generation combines a retrieval step, using similarity search, with a language model that generates the final answer."
            },
            "hard": {
              "question": "Why might retrieval augmented generation help a model answer using facts it was not originally trained on?",
              "choices": [
                "It retrieves relevant outside text for the model to use while answering",
                "The technique prevents a model from ever using any outside information",
                "Retrieval augmented generation only works with information already memorized",
                "This approach removes the language model from the process entirely"
              ],
              "correct": 0,
              "explanation": "By retrieving relevant text first, the model can incorporate facts beyond what it originally learned during training."
            },
            "bonus": {
              "question": "Which situation best illustrates retrieval augmented generation in practice?",
              "choices": [
                "Pulling relevant internal documents, then having a model summarize them",
                "Asking a model a question with absolutely no retrieved information at all",
                "Deleting a document instead of retrieving any information from it",
                "Generating an answer using only memorized training data with no lookup"
              ],
              "correct": 0,
              "explanation": "Retrieving relevant documents first and then having the model use them to generate a summary is a direct example of this technique."
            }
          },
          {
            "id": "embedding-use-cases",
            "easy": {
              "question": "Which of these is a common use case for embeddings?",
              "choices": [
                "Searching documentation by meaning rather than exact wording",
                "Measuring the physical weight of a computer's hardware",
                "Formatting a document's font size and page margins",
                "Encrypting a password before it is stored on a server"
              ],
              "correct": 0,
              "explanation": "Searching documentation by meaning is a classic, widely used application of embeddings in real systems."
            },
            "hard": {
              "question": "Why are embeddings well suited for detecting duplicate or closely related content?",
              "choices": [
                "They capture meaning, so near duplicate text ends up numerically close",
                "Embeddings can only detect content that is spelled character for character identical",
                "Duplicate detection never actually relies on any kind of numeric comparison",
                "Embeddings are unable to represent any relationship between two pieces of text"
              ],
              "correct": 0,
              "explanation": "Since embeddings represent meaning, content that says nearly the same thing ends up close together, making duplicates easy to detect."
            },
            "bonus": {
              "question": "Which task would most directly benefit from using embeddings?",
              "choices": [
                "Recommending articles similar in topic to one a reader just finished",
                "Calculating the exact file size of a saved document",
                "Displaying the current date and time on a webpage",
                "Converting a video file from one format to another"
              ],
              "correct": 0,
              "explanation": "Recommending topically similar articles relies on comparing meaning, which is precisely the kind of task embeddings are built for."
            }
          }
        ]
      },
      {
        "id": "ai-testing-evaluating",
        "title": "Testing & Evaluating AI Systems",
        "icon": "\ud83e\uddea",
        "intro": [
          "This lesson covers how to test and evaluate AI systems, a crucial step before trusting them with real work. By the end, you will understand test cases, edge cases, evaluation metrics, human review, and regression testing.",
          "A test case is a specific input paired with the expected, correct output, used to check whether a system behaves as intended. Running many test cases builds confidence that a system works across a range of situations.",
          "An edge case is an unusual or extreme input that sits at the boundary of what a system is designed to handle. Testing edge cases often reveals problems that ordinary, typical inputs would never expose.",
          "Evaluation metrics are measurable scores used to judge how well a system performs, like accuracy or how closely a response matches an expected answer. Metrics turn a vague sense of quality into something you can actually track over time.",
          "Human review means having a person examine a system's outputs directly, since some qualities, like tone or appropriateness, are hard to measure with a metric alone. Human review catches things automated checks often miss.",
          "Regression testing means re-running old test cases after making a change, to confirm that something which used to work correctly still works. This helps catch new problems accidentally introduced by an update.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "test-cases",
            "easy": {
              "question": "What is a 'test case', in the context of evaluating a system?",
              "choices": [
                "A specific input paired with its expected, correct output",
                "A random guess with no defined expected outcome",
                "A physical device used to measure electrical current",
                "A document describing a company's hiring policy"
              ],
              "correct": 0,
              "explanation": "A test case pairs a specific input with the expected correct output, letting you check whether a system behaves properly."
            },
            "hard": {
              "question": "Why does running many test cases build more confidence than running just one?",
              "choices": [
                "It checks behavior across a wider range of realistic situations",
                "Running more test cases always guarantees a system has zero flaws",
                "A single test case always reveals every possible problem completely",
                "More test cases only ever slow down the process with no real benefit"
              ],
              "correct": 0,
              "explanation": "Covering a wider range of situations through many test cases gives a much fuller picture of how a system actually behaves."
            },
            "bonus": {
              "question": "Which of these best qualifies as a test case?",
              "choices": [
                "Input '2 + 2' paired with the expected output '4'",
                "A single number written with no expected result attached",
                "A blank input with absolutely no output specified",
                "A comment describing how a feature should eventually work"
              ],
              "correct": 0,
              "explanation": "Pairing the input '2 + 2' with its expected result '4' is a clear, concrete example of a proper test case."
            }
          },
          {
            "id": "edge-cases",
            "easy": {
              "question": "What is an 'edge case'?",
              "choices": [
                "An unusual or extreme input at the boundary of what a system handles",
                "The most common, everyday input a system typically receives",
                "A case that only ever occurs inside a physical hardware device",
                "A test case that has no relationship to the system being tested"
              ],
              "correct": 0,
              "explanation": "An edge case is an unusual or extreme input sitting at the boundary of what a system was designed to handle."
            },
            "hard": {
              "question": "Why might testing edge cases reveal problems that typical inputs miss?",
              "choices": [
                "Boundary conditions often expose assumptions that ordinary inputs never trigger",
                "Edge cases are always identical to the most common, typical inputs",
                "Typical inputs always test every boundary condition a system might face",
                "Testing edge cases never actually uncovers any new information at all"
              ],
              "correct": 0,
              "explanation": "Extreme or boundary inputs often expose hidden assumptions in a system that ordinary, everyday inputs simply never trigger."
            },
            "bonus": {
              "question": "Which of these is the best example of an edge case for a text summarizer?",
              "choices": [
                "Submitting a completely empty document with no text at all",
                "Submitting a normal, well formatted three paragraph article",
                "Submitting a document with a clear, typical structure",
                "Submitting the exact same document used during initial testing"
              ],
              "correct": 0,
              "explanation": "An empty document is an extreme, boundary input that a typical article would never represent, making it a genuine edge case."
            }
          },
          {
            "id": "evaluation-metrics",
            "easy": {
              "question": "What is an 'evaluation metric' used for?",
              "choices": [
                "Measuring how well a system performs in a trackable way",
                "Physically weighing the hardware a system runs on",
                "Deleting outdated test cases from a testing suite",
                "Displaying the current time inside a testing dashboard"
              ],
              "correct": 0,
              "explanation": "An evaluation metric is a measurable score used to judge and track how well a system is performing."
            },
            "hard": {
              "question": "Why might a team prefer a numeric metric over a vague sense of quality?",
              "choices": [
                "A metric can be tracked and compared consistently over time",
                "Vague impressions are always more precise than any numeric metric",
                "Numeric metrics can never actually be compared across different points in time",
                "A vague sense of quality is always easier to measure than any metric"
              ],
              "correct": 0,
              "explanation": "A concrete metric can be tracked and compared consistently over time, unlike a vague, subjective impression of quality."
            },
            "bonus": {
              "question": "Which of these is an example of an evaluation metric?",
              "choices": [
                "The percentage of test cases a system answers correctly",
                "The color scheme used in a testing dashboard's interface",
                "The number of employees who work on a development team",
                "The brand name of the computer running the system"
              ],
              "correct": 0,
              "explanation": "The percentage of correctly answered test cases is a concrete, trackable evaluation metric for measuring performance."
            }
          },
          {
            "id": "human-review",
            "easy": {
              "question": "Why is human review sometimes needed alongside automated metrics?",
              "choices": [
                "Some qualities, like tone, are hard to measure with a metric alone",
                "Human review is always slower and less useful than any automated metric",
                "Automated metrics can already measure every quality a system might have",
                "Human reviewers are never able to catch anything an automated check misses"
              ],
              "correct": 0,
              "explanation": "Certain qualities, like tone or appropriateness, are difficult to capture with a number alone, which is where human review helps."
            },
            "hard": {
              "question": "Why might a company add human review for a customer facing chatbot response?",
              "choices": [
                "A person can judge appropriateness and tone in ways a metric might miss",
                "Human review always produces results identical to an automated metric",
                "Metrics alone are always sufficient for judging a chatbot's full quality",
                "Chatbot responses never actually require any form of quality review"
              ],
              "correct": 0,
              "explanation": "A human reviewer can judge subtle qualities like tone and appropriateness that a purely numeric metric might overlook."
            },
            "bonus": {
              "question": "Which situation best shows human review adding real value?",
              "choices": [
                "A reviewer flags a technically correct reply that reads as rude",
                "A reviewer confirms a metric's numeric score without reading anything",
                "A reviewer only checks that a response contains the word 'hello'",
                "A reviewer ignores tone and only counts characters in a response"
              ],
              "correct": 0,
              "explanation": "Catching a technically correct but rude sounding reply is exactly the kind of nuance human review is well suited to catch."
            }
          },
          {
            "id": "regression-testing",
            "easy": {
              "question": "What does 'regression testing' generally involve?",
              "choices": [
                "Re-running old test cases after a change to confirm nothing broke",
                "Deleting all previous test cases before making any new change",
                "Testing a system for the very first time with no prior history",
                "Ignoring past test results whenever a new change is introduced"
              ],
              "correct": 0,
              "explanation": "Regression testing means re-running previously passing test cases after a change to confirm they still pass."
            },
            "hard": {
              "question": "Why is regression testing useful after making a change to a system?",
              "choices": [
                "It helps catch new problems accidentally introduced by that change",
                "It guarantees a system will never have any bugs ever again",
                "Regression testing only checks brand new features, never old ones",
                "Old test cases become irrelevant the moment any change is made"
              ],
              "correct": 0,
              "explanation": "Re-running old tests after a change helps catch new problems that the update may have accidentally introduced."
            },
            "bonus": {
              "question": "Which situation best illustrates regression testing in practice?",
              "choices": [
                "Re-running last month's test suite after fixing an unrelated bug",
                "Running a completely new test case for the very first time",
                "Skipping all previous tests since the system feels stable enough",
                "Deleting old test cases immediately after a new update ships"
              ],
              "correct": 0,
              "explanation": "Re-running an existing test suite after an unrelated fix is a direct, practical example of regression testing in action."
            }
          }
        ]
      },
      {
        "id": "ai-cli-text-processing",
        "title": "Command Line Text Processing",
        "icon": "\ud83d\uddc2\ufe0f",
        "intro": [
          "This lesson covers command line text processing, a set of tools that let you search, filter, and transform text directly from the terminal. By the end, you will understand piping, grep for searching, sort and uniq, word count, and combining tools together.",
          "Piping connects the output of one command directly into the input of another, using the vertical bar character between them. This lets you chain simple tools together to build a more powerful, combined operation.",
          "Grep searches through text for lines matching a specific pattern, printing only the lines that match. It is one of the most commonly used tools for quickly finding information inside a large file.",
          "Sort arranges lines of text into a defined order, like alphabetically or numerically, while uniq removes consecutive duplicate lines from already sorted input. Together they are often used to find and count distinct values.",
          "Word count, run as the wc command, reports the number of lines, words, and characters in a piece of text. It is a fast way to get a quick sense of a file's overall size.",
          "Combining tools with pipes lets you build a small pipeline, like sorting a file then removing duplicates, all in a single line. This composability is one of the most powerful ideas in command line text processing.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "piping",
            "easy": {
              "question": "What does piping do between two commands?",
              "choices": [
                "Sends the output of one command into the input of the next",
                "Permanently deletes the output of the first command entirely",
                "Runs two completely unrelated commands at the exact same time",
                "Copies a file from one folder into a completely different folder"
              ],
              "correct": 0,
              "explanation": "Piping connects one command's output directly to the next command's input, letting them work together in sequence."
            },
            "hard": {
              "question": "Why is the vertical bar character used for piping so useful?",
              "choices": [
                "It lets you chain several simple tools into one combined operation",
                "It always deletes the output of a command with no result shown",
                "It can only be used with exactly one single command at a time",
                "Piping requires writing a separate file to store any intermediate results"
              ],
              "correct": 0,
              "explanation": "Chaining simple tools together with the pipe character lets you build more powerful combined operations from small pieces."
            },
            "bonus": {
              "question": "Which command correctly pipes the output of ls into the grep command?",
              "choices": [
                "ls | grep txt",
                "ls > grep txt",
                "ls grep txt",
                "ls -> grep(txt)"
              ],
              "correct": 0,
              "explanation": "The vertical bar between ls and grep correctly pipes the output of ls into grep as its input."
            }
          },
          {
            "id": "grep-searching",
            "easy": {
              "question": "What does the grep command generally do?",
              "choices": [
                "Searches text and prints only the lines that match a pattern",
                "Permanently deletes every line inside a specified text file",
                "Sorts a file's lines into alphabetical order automatically",
                "Counts the total number of files inside a given folder"
              ],
              "correct": 0,
              "explanation": "Grep searches through text for a specific pattern and prints only the lines where that pattern is found."
            },
            "hard": {
              "question": "Why is grep considered useful for working with a large file?",
              "choices": [
                "It quickly narrows down matching lines instead of reading the whole file",
                "Grep always prints an entire file regardless of any pattern given",
                "Large files cannot be searched using grep under any circumstances",
                "Grep can only be used on files smaller than a few lines"
              ],
              "correct": 0,
              "explanation": "Grep lets you instantly narrow a large file down to just the relevant matching lines, saving time versus reading it all."
            },
            "bonus": {
              "question": "Which command finds every line containing the word 'error' in log.txt?",
              "choices": [
                "grep error log.txt",
                "sort error log.txt",
                "wc error log.txt",
                "uniq error log.txt"
              ],
              "correct": 0,
              "explanation": "Grep followed by the pattern and filename searches log.txt for every line containing the word error."
            }
          },
          {
            "id": "sort-and-uniq",
            "easy": {
              "question": "What does the sort command do to lines of text?",
              "choices": [
                "Arranges them into a defined order, like alphabetical or numeric",
                "Permanently deletes every line that is not already in order",
                "Combines every line in a file into one single long line",
                "Searches for lines that match a specific given pattern"
              ],
              "correct": 0,
              "explanation": "Sort arranges the lines of a text input into a defined order, such as alphabetical or numeric order."
            },
            "hard": {
              "question": "Why does uniq typically need to be used on already sorted input?",
              "choices": [
                "It only removes consecutive duplicate lines sitting next to each other",
                "Uniq automatically sorts any input before removing duplicate lines",
                "Uniq works identically whether or not input has been sorted first",
                "Duplicate lines are never actually removed by the uniq command"
              ],
              "correct": 0,
              "explanation": "Since uniq only removes duplicates that appear consecutively, sorting first ensures matching lines end up next to each other."
            },
            "bonus": {
              "question": "Which combination of commands finds the distinct lines in a file?",
              "choices": [
                "sort file.txt | uniq",
                "grep file.txt | wc",
                "cat file.txt | cat",
                "wc file.txt | sort"
              ],
              "correct": 0,
              "explanation": "Sorting the file first, then piping into uniq, correctly filters it down to just the distinct lines."
            }
          },
          {
            "id": "word-count",
            "easy": {
              "question": "What does the wc command generally report?",
              "choices": [
                "The number of lines, words, and characters in a given text",
                "The alphabetical order of every word inside a given file",
                "Only the exact file size measured in physical storage bytes",
                "A list of every distinct file inside the current folder"
              ],
              "correct": 0,
              "explanation": "The wc command reports the count of lines, words, and characters found within a piece of text."
            },
            "hard": {
              "question": "Why might running wc on a file be a useful first step before deeper analysis?",
              "choices": [
                "It gives a fast, rough sense of the file's overall size",
                "Wc always modifies a file's actual content before any analysis",
                "Wc can only be run after every other command has already run",
                "Word count has no real relationship to a file's overall size"
              ],
              "correct": 0,
              "explanation": "Getting a quick count of lines and words gives an immediate, rough sense of scale before diving into deeper analysis."
            },
            "bonus": {
              "question": "Which command reports only the number of lines in notes.txt?",
              "choices": [
                "wc -l notes.txt",
                "wc -w notes.txt",
                "grep -l notes.txt",
                "sort -l notes.txt"
              ],
              "correct": 0,
              "explanation": "The -l flag with wc specifically reports just the line count for the given file."
            }
          },
          {
            "id": "combining-tools",
            "easy": {
              "question": "What is the benefit of combining several command line tools with pipes?",
              "choices": [
                "It builds a small pipeline that performs several steps in one line",
                "Combining tools always breaks each individual tool's normal behavior",
                "Pipes can only ever connect exactly two commands and never more",
                "Combining tools removes the need for any command to have input"
              ],
              "correct": 0,
              "explanation": "Chaining tools with pipes lets you build a compact pipeline that performs multiple steps together in a single line."
            },
            "hard": {
              "question": "Why might sorting a file before removing duplicates with uniq be a common combined pattern?",
              "choices": [
                "Sorting groups matching lines together so uniq can remove them properly",
                "Uniq works better on completely unsorted, randomly ordered input",
                "Sorting a file always removes duplicate lines on its own already",
                "Combining sort and uniq together produces no meaningful result at all"
              ],
              "correct": 0,
              "explanation": "Sorting first groups identical lines next to each other, which is exactly what allows uniq to remove them correctly afterward."
            },
            "bonus": {
              "question": "Which pipeline finds the number of distinct lines in a file?",
              "choices": [
                "sort file.txt | uniq | wc -l",
                "grep file.txt | sort",
                "wc file.txt | grep",
                "uniq file.txt | cat"
              ],
              "correct": 0,
              "explanation": "Sorting the file, removing duplicates with uniq, then counting lines with wc correctly reports the number of distinct lines."
            }
          }
        ]
      },
      {
        "id": "ai-containers-docker",
        "title": "Containers & Docker Basics",
        "icon": "\ud83d\udc33",
        "intro": [
          "This lesson covers containers and Docker, a way to package software so it runs consistently across different computers. By the end, you will understand what a container is, images, the Dockerfile, running containers, and why isolation matters.",
          "A container packages an application together with everything it needs to run, like libraries and settings, into one self contained unit. This means the same container behaves the same way no matter which computer it runs on.",
          "An image is a saved template used to create containers, holding the application code and everything it depends on. Starting a container from an image always produces the exact same starting environment.",
          "A Dockerfile is a text file listing the steps needed to build an image, like which base system to start from and which files to include. Writing a Dockerfile makes the process of building an image repeatable and shareable.",
          "Running a container starts a live instance of an image, actually executing the packaged application. Multiple containers can run from the very same image at the same time, each operating independently of the others.",
          "Isolation means a container operates separately from the host computer and from other containers, so problems inside one container do not spill over. This makes containers a safer, more predictable way to run software.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-a-container",
            "easy": {
              "question": "What is a 'container', in the context of software?",
              "choices": [
                "A packaged unit containing an application and everything it needs",
                "A physical box used to ship computer hardware",
                "A folder used only to store backup copies of files",
                "A type of virus that spreads between separate computers"
              ],
              "correct": 0,
              "explanation": "A container packages an application together with its dependencies and settings into one self contained, portable unit."
            },
            "hard": {
              "question": "Why does packaging an application with its dependencies help it run consistently across computers?",
              "choices": [
                "The exact same environment travels with the application wherever it runs",
                "Dependencies are always installed separately on every different computer",
                "Consistent behavior across computers has nothing to do with dependencies",
                "Containers remove the need for an application to have any dependencies"
              ],
              "correct": 0,
              "explanation": "Bundling the dependencies directly with the application means the same environment is present everywhere it runs, avoiding mismatches."
            },
            "bonus": {
              "question": "Which of these best describes a benefit of using a container?",
              "choices": [
                "An application behaves the same way on a laptop and a server",
                "A container always requires manually reinstalling every dependency by hand",
                "Containers only work correctly on one single specific computer",
                "A container makes an application permanently unable to be moved"
              ],
              "correct": 0,
              "explanation": "Because a container carries its environment with it, an application behaves consistently across a laptop, a server, or the cloud."
            }
          },
          {
            "id": "images",
            "easy": {
              "question": "What is a Docker 'image'?",
              "choices": [
                "A saved template used to create containers",
                "A physical photograph stored inside a computer's memory",
                "A file that permanently deletes a running container",
                "A type of chart used to visualize computer performance"
              ],
              "correct": 0,
              "explanation": "An image is a saved template holding an application's code and dependencies, used to create containers from."
            },
            "hard": {
              "question": "Why does starting a container from the same image always produce the same starting environment?",
              "choices": [
                "The image itself is a fixed, unchanging template each time it is used",
                "Images change their contents randomly every time a container starts",
                "Containers ignore the image entirely when they first start running",
                "Every image produces a completely different environment each single time"
              ],
              "correct": 0,
              "explanation": "Since an image is a fixed template, launching a new container from it always begins from that exact same starting point."
            },
            "bonus": {
              "question": "Which of these best describes the relationship between an image and a container?",
              "choices": [
                "A container is a running instance created from an image template",
                "An image is a running instance created from a container template",
                "Images and containers are always the exact same single thing",
                "A container must exist before an image can ever be created"
              ],
              "correct": 0,
              "explanation": "An image serves as the fixed template, while a container is the actual running instance launched from that template."
            }
          },
          {
            "id": "dockerfile-basics",
            "easy": {
              "question": "What is a Dockerfile?",
              "choices": [
                "A text file listing the steps needed to build an image",
                "A physical file folder used to store printed documents",
                "A command that permanently deletes a running container",
                "A type of virus that infects a computer's hard drive"
              ],
              "correct": 0,
              "explanation": "A Dockerfile is a text file that lists the steps required to build an image, like a recipe."
            },
            "hard": {
              "question": "Why does writing a Dockerfile make building an image more repeatable?",
              "choices": [
                "The exact same steps run every time, producing a consistent result",
                "Dockerfiles change their instructions randomly every time they are used",
                "A Dockerfile can only ever be used a single time before being deleted",
                "Repeatable image building has no real connection to a Dockerfile at all"
              ],
              "correct": 0,
              "explanation": "Since a Dockerfile lists the same fixed steps each time, running it repeatedly produces a consistent, repeatable image."
            },
            "bonus": {
              "question": "Which of these would typically appear inside a Dockerfile?",
              "choices": [
                "An instruction naming the base system to start building from",
                "A list of employee names working at a software company",
                "The exact retail price of the finished software product",
                "A record of every user who has ever run the container"
              ],
              "correct": 0,
              "explanation": "Specifying the base system to build from is a standard, foundational instruction found near the top of most Dockerfiles."
            }
          },
          {
            "id": "running-containers",
            "easy": {
              "question": "What happens when you run a container from an image?",
              "choices": [
                "A live instance of the image starts actually executing",
                "The original image file is permanently deleted from the disk",
                "The container immediately deletes itself with no further action",
                "Nothing happens, since images cannot ever be run directly"
              ],
              "correct": 0,
              "explanation": "Running a container starts a live, active instance of the image, actually executing the packaged application."
            },
            "hard": {
              "question": "Why might multiple containers be started from the very same image at once?",
              "choices": [
                "Each container runs independently, letting several instances operate in parallel",
                "Only one single container can ever exist from any given image",
                "Running multiple containers from one image is technically impossible",
                "Multiple containers from the same image always conflict and crash immediately"
              ],
              "correct": 0,
              "explanation": "Since each container runs independently, several separate instances can be launched from the same image and operate at the same time."
            },
            "bonus": {
              "question": "Which scenario shows containers being used effectively at scale?",
              "choices": [
                "Running ten containers from one image to handle more user traffic",
                "Deleting an image immediately after only a single container starts",
                "Refusing to start more than one container ever, under any circumstance",
                "Running a container without ever actually using the packaged application"
              ],
              "correct": 0,
              "explanation": "Launching multiple containers from a single image to handle increased traffic is a practical, common real world use case."
            }
          },
          {
            "id": "isolation",
            "easy": {
              "question": "What does 'isolation' mean in the context of containers?",
              "choices": [
                "A container operates separately from the host and other containers",
                "Every container automatically shares all files with every other container",
                "Isolation means a container can never actually run any application",
                "A container is permanently connected to every other running container"
              ],
              "correct": 0,
              "explanation": "Isolation means a container runs separately from the host machine and from other containers, keeping it self contained."
            },
            "hard": {
              "question": "Why does isolation make containers a safer way to run software?",
              "choices": [
                "Problems inside one container do not spill over into others",
                "Isolation always causes every container to crash immediately on start",
                "Isolated containers are more likely to interfere with the host system",
                "Isolation removes any distinction between separate running containers"
              ],
              "correct": 0,
              "explanation": "Since isolated containers are kept separate, a problem or crash inside one does not spread to other containers or the host."
            },
            "bonus": {
              "question": "Which situation best illustrates the benefit of container isolation?",
              "choices": [
                "A crashing test container has no effect on other running containers",
                "A crash inside one container immediately shuts down the entire host computer",
                "Every container automatically restarts every other container when it crashes",
                "A container's crash always deletes every image stored on the host"
              ],
              "correct": 0,
              "explanation": "A crashing container having no effect on the others is exactly the protective behavior that isolation is meant to provide."
            }
          }
        ]
      },
      {
        "id": "ai-apis-for-ai",
        "title": "APIs for AI",
        "icon": "\ud83d\udd17",
        "intro": [
          "This lesson covers how software talks to AI models over an API, the standard way applications send requests and receive generated responses. By the end, you will understand what an API is, requests and responses, API keys, rate limits, and streaming responses.",
          "An API is a defined way for one piece of software to communicate with another, specifying exactly what requests are allowed and what responses to expect. AI providers expose an API so developers can send text and get a model's reply back.",
          "A request sent to an AI API typically includes the text you want the model to respond to, along with settings like which model to use. The API then sends back a response containing the model's generated reply.",
          "An API key is a secret credential that identifies who is making a request and confirms they are authorized to use the service. Keeping an API key private is important, since anyone with it can use your account.",
          "Rate limits cap how many requests can be sent within a certain period of time, protecting the service from being overwhelmed. Exceeding a rate limit typically causes further requests to be temporarily rejected.",
          "Streaming responses send a model's reply back piece by piece as it is generated, rather than waiting for the entire response to finish first. This lets an application start displaying text to a user much sooner.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "what-is-an-api",
            "easy": {
              "question": "What is an API, in general terms?",
              "choices": [
                "A defined way for one piece of software to communicate with another",
                "A physical cable connecting a keyboard to a computer",
                "A type of virus that infects a company's servers",
                "A password required to log into a personal email account"
              ],
              "correct": 0,
              "explanation": "An API defines a structured way for one piece of software to send requests to and receive responses from another."
            },
            "hard": {
              "question": "Why do AI providers expose an API for developers to use?",
              "choices": [
                "It lets applications send text and receive a model's generated reply",
                "APIs exist only to prevent any software from communicating at all",
                "AI providers use APIs exclusively to permanently delete user data",
                "An API removes the need for any application to ever contact a model"
              ],
              "correct": 0,
              "explanation": "Exposing an API lets developers integrate the model into their own applications, sending text and getting a generated reply back."
            },
            "bonus": {
              "question": "Which of these best describes what an API allows two systems to do?",
              "choices": [
                "Exchange requests and responses following a defined, agreed structure",
                "Physically merge into one single combined piece of hardware",
                "Delete each other's stored data without any user awareness",
                "Operate with absolutely no connection or communication between them"
              ],
              "correct": 0,
              "explanation": "An API allows two systems to exchange requests and responses in a structured, predictable, and clearly agreed upon way."
            }
          },
          {
            "id": "requests-and-responses",
            "easy": {
              "question": "What does a request sent to an AI API typically include?",
              "choices": [
                "The text to respond to and settings like which model to use",
                "A physical photograph of the person sending the request",
                "The complete source code of the application making the request",
                "A list of every other request ever sent to that API"
              ],
              "correct": 0,
              "explanation": "A request typically bundles the text you want a reply to, along with settings such as which specific model to use."
            },
            "hard": {
              "question": "Why might an API response include more than just the model's generated text?",
              "choices": [
                "It can include useful details, like how many tokens were used",
                "Responses only ever contain a single word with no other detail",
                "API responses never include any information beyond the raw generated text",
                "Additional response details are always identical to the original request"
              ],
              "correct": 0,
              "explanation": "A response often includes extra useful details beyond the reply itself, such as token counts, which help track usage."
            },
            "bonus": {
              "question": "Which of these best describes the relationship between a request and a response?",
              "choices": [
                "A response is generated by the API after processing a submitted request",
                "A response is always sent before any request has actually been made",
                "Requests and responses have no real relationship to one another",
                "A single request always produces multiple completely unrelated responses"
              ],
              "correct": 0,
              "explanation": "A response is what the API generates and sends back after it receives and processes a submitted request."
            }
          },
          {
            "id": "api-keys",
            "easy": {
              "question": "What is an API key used for?",
              "choices": [
                "Identifying who is making a request and confirming they are authorized",
                "Physically unlocking a locked door inside an office building",
                "Formatting the text contained within a submitted request",
                "Displaying the current date and time inside a response"
              ],
              "correct": 0,
              "explanation": "An API key identifies the requester and confirms they are authorized to use the service, similar to a secret credential."
            },
            "hard": {
              "question": "Why is it important to keep an API key private?",
              "choices": [
                "Anyone who has the key can make requests using your account",
                "API keys are always meant to be shared publicly with everyone",
                "A shared key has no real effect on who can use an account",
                "Keeping a key private prevents an account from working at all"
              ],
              "correct": 0,
              "explanation": "Since possessing the key alone is enough to make requests, keeping it private prevents others from using your account without permission."
            },
            "bonus": {
              "question": "Which situation shows an API key being handled unsafely?",
              "choices": [
                "Posting an API key publicly inside a shared code repository",
                "Storing an API key in a private, secured configuration file",
                "Rotating an API key after suspecting it may have leaked",
                "Restricting who on a team has access to a given API key"
              ],
              "correct": 0,
              "explanation": "Posting a key publicly in a shared repository exposes it to anyone, which is exactly the unsafe handling this practice warns against."
            }
          },
          {
            "id": "rate-limits",
            "easy": {
              "question": "What does a 'rate limit' generally restrict?",
              "choices": [
                "How many requests can be sent within a certain period of time",
                "How many words can appear inside a single response",
                "How many total employees a company is allowed to hire",
                "How many separate API keys a single account can ever hold"
              ],
              "correct": 0,
              "explanation": "A rate limit caps how many requests can be sent within a given period of time, like per minute or per day."
            },
            "hard": {
              "question": "Why might a service enforce a rate limit on incoming requests?",
              "choices": [
                "It protects the service from being overwhelmed by too much traffic",
                "Rate limits exist purely to make a service completely unusable",
                "Limiting requests always improves a service's response speed infinitely",
                "A rate limit guarantees every request is answered instantly with no delay"
              ],
              "correct": 0,
              "explanation": "Capping request volume helps protect the service's infrastructure from being overwhelmed by a sudden surge of traffic."
            },
            "bonus": {
              "question": "Which situation would most likely trigger a rate limit being hit?",
              "choices": [
                "Sending thousands of requests within a single minute from one account",
                "Sending a single request once during an entire calendar day",
                "Waiting several hours between each individual request that is sent",
                "Sending one request and receiving no response back at all"
              ],
              "correct": 0,
              "explanation": "Sending an extremely high volume of requests in a short window is exactly the kind of activity that a rate limit is designed to catch."
            }
          },
          {
            "id": "streaming-responses",
            "easy": {
              "question": "What does a 'streaming response' generally do?",
              "choices": [
                "Sends a reply back piece by piece as it is generated",
                "Waits until the entire reply is finished before sending anything",
                "Deletes a response immediately after it has been fully generated",
                "Sends the exact same response repeatedly in an endless loop"
              ],
              "correct": 0,
              "explanation": "A streaming response sends pieces of the reply back as they are generated, rather than waiting for the whole thing to finish."
            },
            "hard": {
              "question": "Why might streaming responses improve the experience of a chat application?",
              "choices": [
                "Users can start reading text much sooner instead of waiting",
                "Streaming always makes a full response take much longer to arrive",
                "Users must wait exactly as long with streaming as without it",
                "Streaming responses remove the need for a model to generate any text"
              ],
              "correct": 0,
              "explanation": "Since text appears as it is generated, users can start reading right away rather than waiting for the entire response to finish."
            },
            "bonus": {
              "question": "Which scenario best illustrates the benefit of a streaming response?",
              "choices": [
                "Watching a long answer appear gradually instead of all at once at the end",
                "Waiting in total silence until an entire lengthy response is fully ready",
                "Receiving a response before the request has actually even been sent",
                "Seeing no text appear at all until the connection is manually closed"
              ],
              "correct": 0,
              "explanation": "Watching the answer appear gradually as it streams in is the direct, practical benefit streaming responses provide over waiting."
            }
          }
        ]
      },
      {
        "id": "ai-terminal-productivity",
        "title": "Terminal Productivity & Customization",
        "icon": "\ud83d\ude80",
        "intro": [
          "This lesson covers ways to speed up and personalize your work in the terminal. By the end, you will understand aliases, tab completion, command history, shell configuration files, and keyboard shortcuts.",
          "An alias is a short custom name that stands in for a longer command, letting you type a few characters instead of a full phrase. Setting up aliases for commands you run often can save a meaningful amount of typing.",
          "Tab completion automatically fills in the rest of a file name or command as you type, as long as what you typed so far is unambiguous. It saves time and helps prevent simple typos in file names.",
          "Command history keeps a record of commands you have previously run, letting you recall and reuse them instead of retyping everything. Pressing the up arrow typically cycles backward through recent commands.",
          "A shell configuration file, like a dotfile, is loaded automatically when a terminal session starts, letting you define your aliases, preferences, and environment variables in one place. Changes here apply to every new terminal session.",
          "Keyboard shortcuts in the terminal let you move around and edit a command line efficiently, like jumping to the start or end of a line without holding down arrow keys. Learning a few common shortcuts speeds up everyday terminal work considerably.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "aliases",
            "easy": {
              "question": "What is an 'alias' in the context of the terminal?",
              "choices": [
                "A short custom name that stands in for a longer command",
                "A physical shortcut key printed on a keyboard",
                "A folder used to store backup copies of terminal commands",
                "A type of file that cannot be opened from the terminal"
              ],
              "correct": 0,
              "explanation": "An alias is a short custom name you define to stand in for a longer, more complex command."
            },
            "hard": {
              "question": "Why might someone set up an alias for a command they run often?",
              "choices": [
                "It saves typing by replacing a long command with a short name",
                "Aliases always make a command run noticeably slower than before",
                "Setting up an alias permanently deletes the original command",
                "Aliases can only be used for commands that are never repeated"
              ],
              "correct": 0,
              "explanation": "Since an alias replaces a long command with a short name, it meaningfully reduces the typing needed for frequently used commands."
            },
            "bonus": {
              "question": "Which of these is a reasonable use of an alias?",
              "choices": [
                "Typing 'gs' as a shortcut for 'git status'",
                "Typing 'gs' to permanently delete the entire git repository",
                "Typing 'gs' to open an unrelated text editor application",
                "Typing 'gs' to shut down the entire computer immediately"
              ],
              "correct": 0,
              "explanation": "Mapping a short alias like gs to a frequently typed command like git status is a classic, practical use of aliases."
            }
          },
          {
            "id": "tab-completion",
            "easy": {
              "question": "What does tab completion generally do?",
              "choices": [
                "Automatically fills in the rest of an unambiguous file or command name",
                "Permanently deletes a file the moment the tab key is pressed",
                "Opens a brand new terminal window with no content inside it",
                "Randomly changes the name of a file currently being typed"
              ],
              "correct": 0,
              "explanation": "Tab completion automatically finishes typing a file or command name once what you have typed becomes unambiguous."
            },
            "hard": {
              "question": "Why does tab completion help prevent typos in file names?",
              "choices": [
                "It fills in the exact name automatically instead of relying on manual typing",
                "Tab completion always introduces new typos into a file name",
                "Manually typing a file name is always more accurate than tab completion",
                "Tab completion never actually interacts with any file names at all"
              ],
              "correct": 0,
              "explanation": "Since the shell fills in the exact existing file name, tab completion avoids the small manual typing mistakes that cause typos."
            },
            "bonus": {
              "question": "Which scenario shows tab completion working effectively?",
              "choices": [
                "Typing 'doc' then pressing tab to complete 'documents'",
                "Typing an entire file name manually with tab completion turned off",
                "Pressing tab to permanently delete the file currently being typed",
                "Pressing tab to close the terminal window entirely"
              ],
              "correct": 0,
              "explanation": "Typing a partial name and pressing tab to complete it automatically is exactly how tab completion is meant to be used."
            }
          },
          {
            "id": "command-history",
            "easy": {
              "question": "What does command history let you do in a terminal?",
              "choices": [
                "Recall and reuse commands you have previously run",
                "Permanently delete every command you have ever typed",
                "Automatically write new commands with no manual typing at all",
                "View the history of files stored on a completely different computer"
              ],
              "correct": 0,
              "explanation": "Command history keeps a record of past commands, letting you recall and reuse them instead of retyping from scratch."
            },
            "hard": {
              "question": "Why might pressing the up arrow key be useful in a terminal session?",
              "choices": [
                "It cycles backward through recently run commands for easy reuse",
                "It permanently deletes the most recently run command from history",
                "The up arrow always opens a brand new, empty terminal window",
                "Pressing the up arrow has no effect on a terminal session at all"
              ],
              "correct": 0,
              "explanation": "Pressing the up arrow cycles backward through your recent command history, making it easy to reuse or edit an earlier command."
            },
            "bonus": {
              "question": "Which situation shows command history being used effectively?",
              "choices": [
                "Pressing the up arrow to reuse a long command instead of retyping it",
                "Retyping an entire long command from scratch every single time",
                "Deleting a terminal's history immediately before running any command",
                "Ignoring history entirely and guessing at a previously used command"
              ],
              "correct": 0,
              "explanation": "Reusing a long previous command via history instead of retyping it from scratch is a direct, practical productivity benefit."
            }
          },
          {
            "id": "shell-config-files",
            "easy": {
              "question": "What is a shell configuration file generally used for?",
              "choices": [
                "Defining aliases, preferences, and environment variables in one place",
                "Storing a permanent backup of every file on the entire computer",
                "Displaying a list of every user who has ever logged in",
                "Running a single command exactly once before deleting itself"
              ],
              "correct": 0,
              "explanation": "A shell configuration file lets you define aliases, preferences, and environment variables that load automatically each session."
            },
            "hard": {
              "question": "Why do changes made in a shell configuration file apply to every new terminal session?",
              "choices": [
                "The file is automatically loaded each time a new session starts",
                "Configuration files are only ever loaded a single time, ever",
                "Terminal sessions ignore configuration files by default in every case",
                "Changes to a configuration file only apply to one specific session"
              ],
              "correct": 0,
              "explanation": "Because the configuration file is loaded automatically at the start of every session, its settings consistently carry forward each time."
            },
            "bonus": {
              "question": "Which of these would typically be defined inside a shell configuration file?",
              "choices": [
                "A custom alias mapping 'll' to a detailed directory listing command",
                "The exact physical location of a company's office building",
                "A list of every website a user has ever visited",
                "The current price of a company's publicly traded stock"
              ],
              "correct": 0,
              "explanation": "Defining a custom alias like ll is a typical, everyday example of what belongs inside a shell configuration file."
            }
          },
          {
            "id": "keyboard-shortcuts",
            "easy": {
              "question": "What do terminal keyboard shortcuts generally help you do?",
              "choices": [
                "Move around and edit a command line efficiently",
                "Permanently delete files without any confirmation prompt",
                "Automatically write and run brand new commands for you",
                "Physically disconnect a keyboard from its computer"
              ],
              "correct": 0,
              "explanation": "Terminal keyboard shortcuts let you move around and edit the current command line quickly, without relying only on arrow keys."
            },
            "hard": {
              "question": "Why might learning a shortcut to jump to the start of a line save time?",
              "choices": [
                "It avoids repeatedly pressing the left arrow key one character at a time",
                "Jumping to the start of a line always deletes the entire command",
                "Shortcuts for line navigation are never actually faster than arrow keys",
                "This shortcut only works after a command has already been run"
              ],
              "correct": 0,
              "explanation": "A dedicated jump-to-start shortcut moves instantly, saving the time it would take to press the left arrow repeatedly."
            },
            "bonus": {
              "question": "Which situation shows a keyboard shortcut being used effectively in the terminal?",
              "choices": [
                "Jumping to the end of a long command to add a missing flag",
                "Pressing arrow keys one at a time to cross an entire long command",
                "Retyping a whole command from scratch to fix one small typo",
                "Closing the terminal window to fix a single small mistake"
              ],
              "correct": 0,
              "explanation": "Jumping straight to the end of a line to add a flag is a clear, efficient use of a terminal keyboard shortcut."
            }
          }
        ]
      },
      {
        "id": "ai-collaborating-agents",
        "title": "Collaborating with AI Agents on a Team",
        "icon": "\ud83e\udd1d",
        "intro": [
          "This lesson covers how teams can work effectively alongside AI agents on real projects. By the end, you will understand giving clear instructions, reviewing AI generated work, version control as a safety net, shared conventions, and knowing when to step in.",
          "Giving clear instructions to an AI agent means stating the goal, any constraints, and relevant context up front, similar to briefing a new team member. Clearer instructions up front generally lead to less back and forth later.",
          "Reviewing AI generated work means treating it the same way you would treat a teammate's pull request, checking it carefully rather than assuming it is correct. This catches mistakes before they reach production.",
          "Version control acts as a safety net when working with an AI agent, since changes can always be reviewed as a diff and reverted if something goes wrong. This makes it safe to let an agent make substantial changes.",
          "Shared conventions, like a consistent code style or a written set of project guidelines, help an AI agent produce work that fits naturally into an existing codebase. Without shared conventions, a team might get inconsistent results.",
          "Knowing when to step in means recognizing situations where a task needs human judgment, like a sensitive decision or an ambiguous requirement, rather than leaving everything to an agent. Good collaboration means neither ignoring the agent nor blindly trusting it.",
          "With those five ideas in mind, you are ready for the questions ahead. They start easy and get harder the more you get right, and if you miss one, you will see a bonus question reviewing that same idea before the lesson ends."
        ],
        "topics": [
          {
            "id": "clear-instructions",
            "easy": {
              "question": "What does giving clear instructions to an AI agent generally involve?",
              "choices": [
                "Stating the goal, constraints, and context up front",
                "Leaving out every detail so the agent has to guess everything",
                "Providing instructions only after the agent has already finished",
                "Avoiding any explanation of what the actual goal even is"
              ],
              "correct": 0,
              "explanation": "Clear instructions state the goal, relevant constraints, and useful context up front, much like briefing a new team member."
            },
            "hard": {
              "question": "Why might clearer up front instructions reduce back and forth with an agent?",
              "choices": [
                "The agent has enough information to get the task right the first time",
                "Clearer instructions always require far more back and forth than vague ones",
                "Agents ignore instructions entirely regardless of how clearly they are written",
                "Providing context up front always confuses an agent more than clarifies"
              ],
              "correct": 0,
              "explanation": "Providing enough information from the start helps the agent get the task right the first time, reducing the need for corrections."
            },
            "bonus": {
              "question": "Which of these is the clearer instruction to give an AI agent?",
              "choices": [
                "Fix the login bug where users see a blank screen after a wrong password",
                "Fix the bug, whichever one seems most important to you",
                "Make it work somehow, however you think is best",
                "Do something about the login page when you get a chance"
              ],
              "correct": 0,
              "explanation": "Naming the specific bug and its symptom gives the agent enough concrete detail to address the actual problem directly."
            }
          },
          {
            "id": "reviewing-ai-work",
            "easy": {
              "question": "How should AI generated work generally be treated before it is trusted?",
              "choices": [
                "The same way you would treat a teammate's pull request",
                "As automatically correct, requiring no review of any kind",
                "As something that should never be looked at again",
                "As equally trustworthy regardless of what task it involved"
              ],
              "correct": 0,
              "explanation": "AI generated work should be reviewed carefully, similar to how you would review a teammate's pull request before merging it."
            },
            "hard": {
              "question": "Why is it important to review AI generated code before it reaches production?",
              "choices": [
                "Careful review catches mistakes before they can cause real problems",
                "Reviewing AI generated code never actually catches any real mistakes",
                "AI generated code is always guaranteed to be completely correct",
                "Skipping review always results in a more reliable production system"
              ],
              "correct": 0,
              "explanation": "Careful review is what catches mistakes early, before flawed code has a chance to cause real problems in production."
            },
            "bonus": {
              "question": "Which situation shows a team reviewing AI generated work responsibly?",
              "choices": [
                "Reading through a generated pull request and testing it before merging",
                "Merging a generated pull request immediately with no review at all",
                "Deleting a generated pull request without ever reading its contents",
                "Assuming every generated pull request is correct without any testing"
              ],
              "correct": 0,
              "explanation": "Reading through and testing a generated pull request before merging it is exactly the kind of responsible review this practice calls for."
            }
          },
          {
            "id": "version-control-safety-net",
            "easy": {
              "question": "Why does version control act as a safety net when working with an AI agent?",
              "choices": [
                "Changes can be reviewed as a diff and reverted if something goes wrong",
                "Version control permanently deletes any change an agent makes",
                "Version control prevents an agent from ever making any changes",
                "Reverting a change is impossible once an agent has made it"
              ],
              "correct": 0,
              "explanation": "Version control lets you review changes as a diff and revert them if needed, providing a safety net for agent made changes."
            },
            "hard": {
              "question": "Why does version control make it safer to let an agent make substantial changes?",
              "choices": [
                "Any problematic change can be reviewed and rolled back afterward",
                "Substantial changes can never actually be reverted once they are made",
                "Version control has no real effect on the safety of any change",
                "Agents are prevented from making large changes by version control"
              ],
              "correct": 0,
              "explanation": "Knowing a problematic change can be reviewed and rolled back gives teams the confidence to let an agent make larger changes."
            },
            "bonus": {
              "question": "Which situation shows version control functioning as a safety net?",
              "choices": [
                "Reverting a commit after discovering it introduced a new bug",
                "Deleting the entire project history to avoid ever reviewing changes",
                "Making changes with no way to see what was actually modified",
                "Refusing to use version control for any agent generated change"
              ],
              "correct": 0,
              "explanation": "Reverting a problematic commit after spotting a bug is a direct, practical example of version control serving as a safety net."
            }
          },
          {
            "id": "shared-conventions",
            "easy": {
              "question": "Why are shared conventions, like a consistent code style, useful when working with an AI agent?",
              "choices": [
                "They help the agent produce work that fits naturally into the codebase",
                "Shared conventions always make an agent's output less consistent overall",
                "Conventions have no real effect on how an agent's work turns out",
                "Agents are incapable of following any written project guidelines"
              ],
              "correct": 0,
              "explanation": "Shared conventions give the agent a consistent style to follow, helping its output blend naturally into the existing codebase."
            },
            "hard": {
              "question": "Why might a team without written project guidelines get inconsistent results from an agent?",
              "choices": [
                "The agent has no clear standard to follow, so its choices vary",
                "Written guidelines always produce worse results than having none at all",
                "Agents ignore project guidelines even when they are clearly written",
                "Consistency has no real connection to whether guidelines exist at all"
              ],
              "correct": 0,
              "explanation": "Without a clear written standard to follow, the agent's stylistic choices can vary from task to task, producing inconsistency."
            },
            "bonus": {
              "question": "Which of these best illustrates the value of shared conventions?",
              "choices": [
                "An agent formatting new code to match the project's existing style",
                "An agent introducing a completely new, unrelated style with each request",
                "A team ignoring all existing code style when writing new instructions",
                "An agent refusing to write any code without a written guideline present"
              ],
              "correct": 0,
              "explanation": "Matching new code to the project's existing style is exactly the kind of consistency that shared conventions are meant to produce."
            }
          },
          {
            "id": "knowing-when-to-step-in",
            "easy": {
              "question": "What does 'knowing when to step in' generally mean when working with an AI agent?",
              "choices": [
                "Recognizing tasks that need human judgment rather than full automation",
                "Leaving every single decision entirely up to the agent at all times",
                "Never allowing an agent to complete any task without full supervision",
                "Stepping in constantly regardless of whether it is actually needed"
              ],
              "correct": 0,
              "explanation": "It means recognizing situations, like a sensitive decision or ambiguous requirement, that call for human judgment rather than full automation."
            },
            "hard": {
              "question": "Why might an ambiguous requirement be a good moment for a person to step in?",
              "choices": [
                "A person can clarify intent in ways an agent might otherwise guess wrong",
                "Ambiguous requirements are always handled perfectly by an agent alone",
                "Stepping in during ambiguity always makes the outcome worse overall",
                "Agents are always better than people at resolving unclear requirements"
              ],
              "correct": 0,
              "explanation": "A person can clarify the true intent behind an ambiguous requirement, avoiding the kind of guess an agent might get wrong."
            },
            "bonus": {
              "question": "Which situation best shows good judgment about when to step in?",
              "choices": [
                "A person reviewing a sensitive decision before letting an agent proceed",
                "A person stepping in on every single trivial task an agent performs",
                "Never once stepping in regardless of how sensitive a decision is",
                "Letting an agent handle a sensitive decision with zero human involvement"
              ],
              "correct": 0,
              "explanation": "Reviewing a sensitive decision before letting the agent proceed is exactly the kind of judgment call this practice is about."
            }
          }
        ]
      }
    ]
  }
];

const PROGRESS_KEY = "aied-progress";

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : { completed: [] };
  } catch {
    return { completed: [] };
  }
}

function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

let progress = loadProgress();

// ---- session state for the lesson currently in progress ----
let currentTreeIndex = null;
let currentLessonIndex = null;
let pendingLessonIndex = null;
let slot = 0;
let phase = "main";
let momentum = 0;
let correctCount = 0;
let wrongTopics = [];
let bonusQueue = [];
let currentTopicId = null;
let answered = false;

const screens = {
  home: document.getElementById("home-screen"),
  trees: document.getElementById("tree-select-screen"),
  map: document.getElementById("map-screen"),
  intro: document.getElementById("lesson-intro-screen"),
  lesson: document.getElementById("lesson-screen"),
  complete: document.getElementById("complete-screen"),
  terminal: document.getElementById("terminal-screen"),
};

function showScreen(name) {
  Object.values(screens).forEach((el) => el.setAttribute("hidden", ""));
  screens[name].removeAttribute("hidden");
}

const treeList = document.getElementById("tree-list");
const mapHeading = document.getElementById("map-heading");
const mapBackBtn = document.getElementById("map-back-btn");
const lessonPath = document.getElementById("lesson-path");
const lessonHeading = document.getElementById("lesson-heading");
const bonusBanner = document.getElementById("bonus-banner");
const introHeading = document.getElementById("intro-heading");
const introParagraphs = document.getElementById("intro-paragraphs");
const introStartBtn = document.getElementById("intro-start-btn");
const introBackBtn = document.getElementById("intro-back-btn");
const quizQuestion = document.getElementById("quiz-question");
const quizChoices = document.getElementById("quiz-choices");
const feedback = document.getElementById("feedback");
const explanationEl = document.getElementById("explanation");
const nextBtn = document.getElementById("next-btn");
const exitBtn = document.getElementById("exit-btn");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const completeTitle = document.getElementById("complete-title");
const completeSummary = document.getElementById("complete-summary");
const completeTerminalBtn = document.getElementById("complete-terminal-btn");
const appCard = document.getElementById("app-card");

function setCardTheme(themeId) {
  appCard.className = "card" + (themeId ? ` theme-${themeId}` : "");
}

function renderTreeSelect() {
  treeList.innerHTML = "";
  skillTrees.forEach((tree, index) => {
    const completedCount = tree.lessons.filter((l) => progress.completed.includes(l.id)).length;

    const card = document.createElement("button");
    card.className = `tree-card theme-${tree.id}`;
    card.addEventListener("click", () => openTree(index));

    const iconEl = document.createElement("span");
    iconEl.className = "tree-card-icon";
    iconEl.textContent = tree.icon;

    const body = document.createElement("span");
    body.className = "tree-card-body";

    const titleEl = document.createElement("span");
    titleEl.className = "tree-card-title";
    titleEl.textContent = tree.title;

    const subtitleEl = document.createElement("span");
    subtitleEl.className = "tree-card-subtitle";
    subtitleEl.textContent = tree.subtitle;

    const treeComplete = completedCount === tree.lessons.length;
    const progressEl = document.createElement("span");
    progressEl.className = "tree-card-progress" + (treeComplete ? " tree-complete" : "");
    progressEl.textContent = treeComplete
      ? `🏆 All ${tree.lessons.length} lessons complete`
      : `${completedCount}/${tree.lessons.length} lessons complete`;

    body.appendChild(titleEl);
    body.appendChild(subtitleEl);
    body.appendChild(progressEl);
    card.appendChild(iconEl);
    card.appendChild(body);
    treeList.appendChild(card);
  });

  const terminalCard = document.createElement("button");
  terminalCard.className = "tree-card theme-terminal";
  terminalCard.addEventListener("click", () => {
    setCardTheme("terminal");
    renderTerminalHome();
    showTerminalHome();
    showScreen("terminal");
  });

  const terminalIconEl = document.createElement("span");
  terminalIconEl.className = "tree-card-icon";
  terminalIconEl.textContent = "⌨️";

  const terminalBody = document.createElement("span");
  terminalBody.className = "tree-card-body";

  const terminalTitleEl = document.createElement("span");
  terminalTitleEl.className = "tree-card-title";
  terminalTitleEl.textContent = "Practice Terminal";

  const terminalSubtitleEl = document.createElement("span");
  terminalSubtitleEl.className = "tree-card-subtitle";
  terminalSubtitleEl.textContent = "Hands-on command line practice";

  const terminalProgressEl = document.createElement("span");
  terminalProgressEl.className = "tree-card-progress";
  terminalProgressEl.textContent = `${terminalProgress.xp} XP earned`;

  terminalBody.appendChild(terminalTitleEl);
  terminalBody.appendChild(terminalSubtitleEl);
  terminalBody.appendChild(terminalProgressEl);
  terminalCard.appendChild(terminalIconEl);
  terminalCard.appendChild(terminalBody);
  treeList.appendChild(terminalCard);
}

function openTree(index) {
  currentTreeIndex = index;
  setCardTheme(skillTrees[index].id);
  mapHeading.textContent = skillTrees[index].title;
  showScreen("map");
  renderMap();
}

mapBackBtn.addEventListener("click", () => {
  setCardTheme(null);
  renderTreeSelect();
  showScreen("trees");
});

function renderMap() {
  const tree = skillTrees[currentTreeIndex];
  lessonPath.innerHTML = "";
  let nextLessonNode = null;

  tree.lessons.forEach((lesson, index) => {
    const unlocked = index === 0 || progress.completed.includes(tree.lessons[index - 1].id);
    const isComplete = progress.completed.includes(lesson.id);

    const node = document.createElement("button");
    node.className = "lesson-node" + (isComplete ? " complete" : "");
    node.textContent = lesson.icon;
    node.disabled = !unlocked;
    node.addEventListener("click", () => showLessonIntro(index));

    const label = document.createElement("span");
    label.className = "node-label";
    label.textContent = lesson.title;
    node.appendChild(label);

    if (isComplete) {
      const badge = document.createElement("span");
      badge.className = "node-badge";
      badge.textContent = "⭐";
      node.appendChild(badge);
    } else if (unlocked && !nextLessonNode) {
      nextLessonNode = node;
    }

    lessonPath.appendChild(node);
  });

  if (nextLessonNode) {
    nextLessonNode.scrollIntoView({ behavior: "auto", block: "center" });
  }
}

function showLessonIntro(index) {
  pendingLessonIndex = index;
  const lesson = skillTrees[currentTreeIndex].lessons[index];

  introHeading.textContent = lesson.title;
  introParagraphs.innerHTML = "";
  lesson.intro.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    introParagraphs.appendChild(p);
  });

  showScreen("intro");
}

introStartBtn.addEventListener("click", () => startLesson(pendingLessonIndex));

introBackBtn.addEventListener("click", () => {
  showScreen("map");
  renderMap();
});

function startLesson(index) {
  currentLessonIndex = index;
  slot = 0;
  phase = "main";
  momentum = 0;
  correctCount = 0;
  wrongTopics = [];
  bonusQueue = [];

  const lesson = skillTrees[currentTreeIndex].lessons[index];
  lessonHeading.textContent = lesson.title;
  showScreen("lesson");
  renderNextQuestion();
}

function renderNextQuestion() {
  const lesson = skillTrees[currentTreeIndex].lessons[currentLessonIndex];
  const questionsPerLesson = lesson.topics.length * 2;
  let questionData;
  let topic;

  if (phase === "main") {
    if (slot >= questionsPerLesson) {
      if (wrongTopics.length > 0) {
        phase = "bonus";
        bonusQueue = [...wrongTopics];
        renderNextQuestion();
        return;
      }
      finishLesson();
      return;
    }
    topic = lesson.topics[slot % lesson.topics.length];
    const variant = momentum >= 1 ? "hard" : "easy";
    questionData = topic[variant];
    currentTopicId = topic.id;

    bonusBanner.setAttribute("hidden", "");
    progressBar.style.width = `${(slot / questionsPerLesson) * 100}%`;
    progressText.textContent = `Question ${slot + 1} of ${questionsPerLesson}`;
  } else {
    if (bonusQueue.length === 0) {
      finishLesson();
      return;
    }
    const topicId = bonusQueue.shift();
    topic = lesson.topics.find((t) => t.id === topicId);
    questionData = topic.bonus;
    currentTopicId = topicId;

    bonusBanner.removeAttribute("hidden");
    progressBar.style.width = "100%";
    progressText.textContent =
      bonusQueue.length > 0
        ? `${bonusQueue.length} bonus question${bonusQueue.length === 1 ? "" : "s"} left after this`
        : "Last bonus question";
  }

  renderQuestion(questionData);
}

function shuffleChoices(questionData) {
  const order = questionData.choices.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    ...questionData,
    choices: order.map((i) => questionData.choices[i]),
    correct: order.indexOf(questionData.correct),
  };
}

function renderQuestion(rawQuestionData) {
  const questionData = shuffleChoices(rawQuestionData);
  answered = false;
  quizQuestion.textContent = questionData.question;

  quizChoices.innerHTML = "";
  questionData.choices.forEach((choiceText, index) => {
    const button = document.createElement("button");
    button.textContent = choiceText;
    button.style.setProperty("--choice-delay", `${index * 0.05}s`);
    button.addEventListener("click", () => selectAnswer(index, questionData, button));
    quizChoices.appendChild(button);
  });

  feedback.textContent = "";
  feedback.className = "feedback";
  explanationEl.textContent = "";
  nextBtn.disabled = true;
}

function selectAnswer(index, questionData, clickedButton) {
  if (answered) return;
  answered = true;

  const buttons = Array.from(quizChoices.children);
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === questionData.correct) button.classList.add("correct");
  });

  const isCorrect = index === questionData.correct;

  if (isCorrect) {
    feedback.textContent = "Nice work! 🎉";
    feedback.className = "feedback correct";
    if (phase === "main") {
      momentum = Math.min(momentum + 1, 2);
      correctCount += 1;
    }
  } else {
    clickedButton.classList.add("incorrect");
    feedback.textContent = "Not quite. Here's why:";
    feedback.className = "feedback incorrect";
    if (phase === "main") {
      momentum = Math.max(momentum - 1, -1);
      if (!wrongTopics.includes(currentTopicId)) wrongTopics.push(currentTopicId);
    }
  }

  explanationEl.textContent = questionData.explanation;
  nextBtn.disabled = false;
}

const LESSON_TERMINAL_LINKS = {
  "ai-tools-basics": "basics",
  "ai-tools-linux-basics": "file-management",
};

function finishLesson() {
  const lesson = skillTrees[currentTreeIndex].lessons[currentLessonIndex];
  const questionsPerLesson = lesson.topics.length * 2;

  if (!progress.completed.includes(lesson.id)) {
    progress.completed.push(lesson.id);
    saveProgress(progress);
  }

  completeTitle.textContent = "Lesson Complete! 🎉";
  const bonusNote =
    wrongTopics.length > 0
      ? ` You also reviewed ${wrongTopics.length} bonus question${wrongTopics.length === 1 ? "" : "s"} on the topics you missed.`
      : " Perfect run. No bonus review needed.";
  completeSummary.textContent = `You got ${correctCount}/${questionsPerLesson} right on "${lesson.title}".${bonusNote}`;

  const linkedSetId = LESSON_TERMINAL_LINKS[lesson.id];
  if (linkedSetId) {
    completeTerminalBtn.removeAttribute("hidden");
    completeTerminalBtn.onclick = () => openTerminalChallengeSet(linkedSetId);
  } else {
    completeTerminalBtn.setAttribute("hidden", "");
    completeTerminalBtn.onclick = null;
  }

  showScreen("complete");
}

nextBtn.addEventListener("click", () => {
  if (phase === "main") slot += 1;
  renderNextQuestion();
});

exitBtn.addEventListener("click", () => {
  showScreen("map");
  renderMap();
});

document.getElementById("home-continue-btn").addEventListener("click", () => {
  setCardTheme(null);
  renderTreeSelect();
  showScreen("trees");
});

document.getElementById("complete-continue-btn").addEventListener("click", () => {
  showScreen("map");
  renderMap();
});

// =========================================================================
// Practice Terminal: virtual filesystem, command engine, and challenges.
// Everything below runs against an in-memory virtual filesystem only.
// It never reads, writes, or executes anything on the user's real computer.
// =========================================================================

const HOME_PATH = ["home", "guest"];

function makeDefaultVFS() {
  return {
    type: "dir",
    name: "/",
    children: {
      home: {
        type: "dir",
        name: "home",
        children: {
          guest: {
            type: "dir",
            name: "guest",
            children: {
              "welcome.txt": {
                type: "file",
                name: "welcome.txt",
                content: "Welcome to the Practice Terminal!\nTry: ls, pwd, or cd projects\nType \"help\" any time to see every available command.\n",
              },
              projects: {
                type: "dir",
                name: "projects",
                children: {
                  website: {
                    type: "dir",
                    name: "website",
                    children: {
                      "index.html": { type: "file", name: "index.html", content: "<!DOCTYPE html>\n<html>\n  <body>Hello</body>\n</html>\n" },
                      "app.js": { type: "file", name: "app.js", content: "// TODO: build the app\n" },
                    },
                  },
                },
              },
              documents: {
                type: "dir",
                name: "documents",
                children: {
                  "notes.txt": { type: "file", name: "notes.txt", content: "Grocery list:\n- eggs\n- milk\n" },
                },
              },
            },
          },
        },
      },
    },
  };
}

let vfsRoot = makeDefaultVFS();
let cwd = [...HOME_PATH];

function resolvePath(fromCwd, input) {
  let segments;
  if (input.startsWith("/")) {
    segments = [];
  } else if (input === "~" || input.startsWith("~/")) {
    segments = [...HOME_PATH];
    input = input.slice(1);
  } else {
    segments = [...fromCwd];
  }

  for (const part of input.split("/")) {
    if (part === "" || part === ".") continue;
    if (part === "..") {
      if (segments.length > 0) segments.pop();
      continue;
    }
    segments.push(part);
  }
  return segments;
}

function getNode(segments) {
  let node = vfsRoot;
  for (const seg of segments) {
    if (!node || node.type !== "dir" || !node.children[seg]) return null;
    node = node.children[seg];
  }
  return node;
}

function nodeExists(segments) {
  return getNode(segments) !== null;
}

function formatPath(segments) {
  return "/" + segments.join("/");
}

function friendlyPath(segments) {
  const full = formatPath(segments);
  const homeFull = formatPath(HOME_PATH);
  if (full === homeFull) return "~";
  if (full.startsWith(homeFull + "/")) return "~" + full.slice(homeFull.length);
  return full;
}

function arraysEqual(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

function err(text) {
  return { text, error: true };
}

function tokenize(input) {
  const tokens = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (c === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (c === " " && !inQuotes) {
      if (current) {
        tokens.push(current);
        current = "";
      }
      continue;
    }
    current += c;
  }
  if (current) tokens.push(current);
  return tokens;
}

function globToRegex(glob) {
  const escaped = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".");
  return new RegExp("^" + escaped + "$");
}

const KNOWN_COMMANDS = ["pwd", "ls", "cd", "mkdir", "touch", "cp", "mv", "rm", "cat", "echo", "clear", "find", "grep", "help"];

function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

function suggestCommand(input) {
  let best = null;
  let bestDist = Infinity;
  for (const cmd of KNOWN_COMMANDS) {
    const d = levenshtein(input, cmd);
    if (d < bestDist) {
      bestDist = d;
      best = cmd;
    }
  }
  return bestDist <= 2 ? best : null;
}

function cmdPwd() {
  return [formatPath(cwd)];
}

function cmdLs(args) {
  const pathArg = args.find((a) => !a.startsWith("-"));
  const target = pathArg ? resolvePath(cwd, pathArg) : cwd;
  const node = getNode(target);
  if (!node) return [err(`ls: ${pathArg}: No such file or directory`)];
  if (node.type === "file") return [node.name];
  const names = Object.keys(node.children).sort();
  if (names.length === 0) return [];
  return [names.map((n) => (node.children[n].type === "dir" ? n + "/" : n)).join("  ")];
}

function cmdCd(args) {
  const target = args[0] ? resolvePath(cwd, args[0]) : [...HOME_PATH];
  const node = getNode(target);
  if (!node) return [err(`cd: ${args[0]}: No such file or directory`)];
  if (node.type !== "dir") return [err(`cd: ${args[0]}: Not a directory`)];
  cwd = target;
  return [];
}

function cmdMkdir(args) {
  if (!args[0]) return [err("mkdir: missing operand")];
  const target = resolvePath(cwd, args[0]);
  const name = target[target.length - 1];
  const parent = getNode(target.slice(0, -1));
  if (!parent || parent.type !== "dir") return [err(`mkdir: cannot create directory '${args[0]}': No such file or directory`)];
  if (parent.children[name]) return [err(`mkdir: cannot create directory '${args[0]}': File exists`)];
  parent.children[name] = { type: "dir", name, children: {} };
  return [];
}

function cmdTouch(args) {
  if (!args[0]) return [err("touch: missing file operand")];
  const target = resolvePath(cwd, args[0]);
  const name = target[target.length - 1];
  const parent = getNode(target.slice(0, -1));
  if (!parent || parent.type !== "dir") return [err(`touch: cannot touch '${args[0]}': No such file or directory`)];
  if (!parent.children[name]) parent.children[name] = { type: "file", name, content: "" };
  return [];
}

function resolveDestination(destArg, srcName) {
  const destSeg = resolvePath(cwd, destArg);
  const destNode = getNode(destSeg);
  if (destNode && destNode.type === "dir") {
    return { name: srcName, parentSeg: destSeg };
  }
  return { name: destSeg[destSeg.length - 1], parentSeg: destSeg.slice(0, -1) };
}

function cmdCp(args) {
  const positional = args.filter((a) => !a.startsWith("-"));
  if (positional.length < 2) return [err("cp: missing file operand")];
  const [srcArg, destArg] = positional;
  const src = getNode(resolvePath(cwd, srcArg));
  if (!src) return [err(`cp: ${srcArg}: No such file or directory`)];
  if (src.type === "dir") return [err(`cp: ${srcArg}: is a directory (not copied)`)];
  const { name, parentSeg } = resolveDestination(destArg, src.name);
  const parent = getNode(parentSeg);
  if (!parent || parent.type !== "dir") return [err(`cp: cannot create '${destArg}': No such file or directory`)];
  parent.children[name] = { type: "file", name, content: src.content };
  return [];
}

function cmdMv(args) {
  const positional = args.filter((a) => !a.startsWith("-"));
  if (positional.length < 2) return [err("mv: missing file operand")];
  const [srcArg, destArg] = positional;
  const srcSeg = resolvePath(cwd, srcArg);
  const src = getNode(srcSeg);
  if (!src) return [err(`mv: ${srcArg}: No such file or directory`)];
  const srcParent = getNode(srcSeg.slice(0, -1));
  const { name, parentSeg } = resolveDestination(destArg, src.name);
  const destParent = getNode(parentSeg);
  if (!destParent || destParent.type !== "dir") return [err(`mv: cannot move to '${destArg}': No such file or directory`)];
  destParent.children[name] = { ...src, name };
  delete srcParent.children[src.name];
  return [];
}

function cmdRm(args) {
  const recursive = args.includes("-r") || args.includes("-rf") || args.includes("-fr");
  const pathArg = args.find((a) => !a.startsWith("-"));
  if (!pathArg) return [err("rm: missing operand")];
  const target = resolvePath(cwd, pathArg);
  const node = getNode(target);
  if (!node) return [err(`rm: ${pathArg}: No such file or directory`)];
  if (node.type === "dir" && !recursive) return [err(`rm: ${pathArg}: is a directory`)];
  const parent = getNode(target.slice(0, -1));
  delete parent.children[node.name];
  return [];
}

function cmdCat(args) {
  if (!args[0]) return [err("cat: missing file operand")];
  const target = resolvePath(cwd, args[0]);
  const node = getNode(target);
  if (!node) return [err(`cat: ${args[0]}: No such file or directory`)];
  if (node.type === "dir") return [err(`cat: ${args[0]}: Is a directory`)];
  return node.content ? node.content.replace(/\n$/, "").split("\n") : [""];
}

function cmdEcho(args) {
  const gtIndex = args.indexOf(">");
  const appendIndex = args.indexOf(">>");
  if (gtIndex !== -1 || appendIndex !== -1) {
    const idx = appendIndex !== -1 ? appendIndex : gtIndex;
    const append = appendIndex !== -1;
    const text = args.slice(0, idx).join(" ");
    const fileArg = args[idx + 1];
    if (!fileArg) return [err("echo: syntax error near unexpected token newline")];
    const target = resolvePath(cwd, fileArg);
    const name = target[target.length - 1];
    const parent = getNode(target.slice(0, -1));
    if (!parent || parent.type !== "dir") return [err(`echo: ${fileArg}: No such file or directory`)];
    const existing = parent.children[name];
    if (existing && existing.type === "dir") return [err(`echo: ${fileArg}: Is a directory`)];
    const newContent = (append && existing ? existing.content : "") + text + "\n";
    parent.children[name] = { type: "file", name, content: newContent };
    return [];
  }
  return [args.join(" ")];
}

function cmdFind(args) {
  let startSeg = cwd;
  let namePattern = null;
  let i = 0;
  if (args[0] && !args[0].startsWith("-")) {
    startSeg = resolvePath(cwd, args[0]);
    i = 1;
  }
  for (; i < args.length; i++) {
    if (args[i] === "-name" && args[i + 1]) {
      namePattern = args[i + 1];
      i++;
    }
  }
  const startNode = getNode(startSeg);
  if (!startNode) return [err(`find: '${args[0]}': No such file or directory`)];
  const regex = namePattern ? globToRegex(namePattern) : null;
  const results = [];

  function walk(node, segs) {
    if (!regex || regex.test(node.name)) results.push(formatPath(segs) || "/");
    if (node.type === "dir") {
      Object.keys(node.children)
        .sort()
        .forEach((key) => walk(node.children[key], [...segs, key]));
    }
  }

  walk(startNode, startSeg);
  return results.length ? results : ["(no results)"];
}

function cmdGrep(args) {
  const positional = args.filter((a) => !a.startsWith("-"));
  if (positional.length < 2) return [err("grep: missing operand")];
  const [pattern, fileArg] = positional;
  const target = resolvePath(cwd, fileArg);
  const node = getNode(target);
  if (!node) return [err(`grep: ${fileArg}: No such file or directory`)];
  if (node.type === "dir") return [err(`grep: ${fileArg}: Is a directory`)];
  let regex;
  try {
    regex = new RegExp(pattern);
  } catch {
    regex = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  }
  const matches = node.content.split("\n").filter((line) => regex.test(line));
  return matches;
}

function cmdHelp() {
  return [
    "Available commands:",
    "  pwd            show your current directory",
    "  ls [path]      list files and folders",
    "  cd [path]      change directory (cd .. goes up, cd alone goes home)",
    "  mkdir <name>   create a new folder",
    "  touch <name>   create a new empty file",
    "  cp <a> <b>     copy a file",
    "  mv <a> <b>     move or rename a file",
    "  rm [-r] <name> delete a file (-r for a folder)",
    "  cat <file>     print a file's contents",
    "  echo <text>    print text (use > file or >> file to write to a file)",
    "  find [path] -name <pattern>   search for files by name",
    "  grep <pattern> <file>         search inside a file",
    "  clear          clear the screen",
  ];
}

// ---- terminal rendering ----

const terminalOutput = document.getElementById("terminal-output");
const terminalPromptEl = document.getElementById("terminal-prompt");
const terminalInput = document.getElementById("terminal-input");
const terminalHomeView = document.getElementById("terminal-home");
const terminalActiveView = document.getElementById("terminal-active");
const terminalXpDisplay = document.getElementById("terminal-xp-display");
const terminalAchievementsEl = document.getElementById("terminal-achievements");
const terminalFreeplayBtn = document.getElementById("terminal-freeplay-btn");
const terminalSetList = document.getElementById("terminal-set-list");
const terminalActiveBackBtn = document.getElementById("terminal-active-back-btn");
const terminalChallengePanel = document.getElementById("terminal-challenge-panel");
const terminalChallengeProgress = document.getElementById("terminal-challenge-progress");
const terminalChallengeTitle = document.getElementById("terminal-challenge-title");
const terminalChallengeInstructions = document.getElementById("terminal-challenge-instructions");
const terminalHintBtn = document.getElementById("terminal-hint-btn");
const terminalHintText = document.getElementById("terminal-hint-text");
const terminalFreeplayBanner = document.getElementById("terminal-freeplay-banner");
const terminalBackBtn = document.getElementById("terminal-back-btn");
const terminalResetBtn = document.getElementById("terminal-reset-btn");

let commandHistoryList = [];
let historyPointer = 0;

function updatePromptDisplay() {
  terminalPromptEl.textContent = `guest@aied ${friendlyPath(cwd)} %`;
}

function appendOutputLine(text, className) {
  const line = document.createElement("div");
  if (className) line.className = className;
  line.textContent = text;
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function clearOutput() {
  terminalOutput.innerHTML = "";
}

function runCommand(rawInput) {
  appendOutputLine(`${terminalPromptEl.textContent} ${rawInput}`, "terminal-line-prompt");

  const trimmed = rawInput.trim();
  if (!trimmed) return;

  commandHistoryList.push(trimmed);
  historyPointer = commandHistoryList.length;

  const [cmdName, ...args] = tokenize(trimmed);

  if (cmdName === "clear") {
    clearOutput();
    return;
  }

  let outputItems;
  switch (cmdName) {
    case "pwd":
      outputItems = cmdPwd();
      break;
    case "ls":
      outputItems = cmdLs(args);
      break;
    case "cd":
      outputItems = cmdCd(args);
      break;
    case "mkdir":
      outputItems = cmdMkdir(args);
      break;
    case "touch":
      outputItems = cmdTouch(args);
      break;
    case "cp":
      outputItems = cmdCp(args);
      break;
    case "mv":
      outputItems = cmdMv(args);
      break;
    case "rm":
      outputItems = cmdRm(args);
      break;
    case "cat":
      outputItems = cmdCat(args);
      break;
    case "echo":
      outputItems = cmdEcho(args);
      break;
    case "find":
      outputItems = cmdFind(args);
      break;
    case "grep":
      outputItems = cmdGrep(args);
      break;
    case "help":
      outputItems = cmdHelp();
      break;
    default: {
      const suggestion = suggestCommand(cmdName);
      outputItems = [
        err(`zsh: command not found: ${cmdName}`),
        suggestion
          ? `Did you mean "${suggestion}"? Type "help" to see all available commands.`
          : `Type "help" to see all available commands.`,
      ];
    }
  }

  outputItems.forEach((item) => {
    if (item && typeof item === "object" && item.error) {
      appendOutputLine(item.text, "terminal-line-error");
    } else {
      appendOutputLine(item, "");
    }
  });

  updatePromptDisplay();

  if (cmdName === "cd" && outputItems.length === 0) {
    terminalStats.cdCount += 1;
    maybeAwardAchievement("explorer");
  }

  if (!terminalStats.usedAnyCommand) {
    terminalStats.usedAnyCommand = true;
    maybeAwardAchievement("first-command");
  }
  saveTerminalProgress();

  if (terminalMode === "guided") checkChallengeProgress(cmdName, args, outputItems);
}

terminalInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const value = terminalInput.value;
    terminalInput.value = "";
    runCommand(value);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (historyPointer > 0) {
      historyPointer -= 1;
      terminalInput.value = commandHistoryList[historyPointer] || "";
    }
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (historyPointer < commandHistoryList.length) {
      historyPointer += 1;
      terminalInput.value = commandHistoryList[historyPointer] || "";
    }
  }
});

// ---- challenge sets ----

const terminalChallengeSets = [
  {
    id: "basics",
    title: "Terminal Basics",
    icon: "🧭",
    challenges: [
      {
        title: "Where are you?",
        instructions: "Print your current working directory.",
        hint: "Try: pwd",
        xp: 10,
        check: (cmdName) => cmdName === "pwd",
      },
      {
        title: "Look around",
        instructions: "List the files and folders in your current directory.",
        hint: "Try: ls",
        xp: 10,
        check: (cmdName) => cmdName === "ls",
      },
      {
        title: "Step inside",
        instructions: 'Move into the "documents" folder.',
        hint: "Try: cd documents",
        xp: 15,
        check: () => arraysEqual(cwd, [...HOME_PATH, "documents"]),
      },
      {
        title: "Make a new folder",
        instructions: 'Create a new folder called "notes" in your current directory.',
        hint: "Try: mkdir notes",
        xp: 15,
        check: () => {
          const node = getNode([...cwd, "notes"]);
          return !!node && node.type === "dir";
        },
      },
      {
        title: "Create a file",
        instructions: 'Create an empty file called "todo.txt".',
        hint: "Try: touch todo.txt",
        xp: 15,
        check: () => nodeExists([...cwd, "todo.txt"]),
      },
    ],
  },
  {
    id: "file-management",
    title: "File Management",
    icon: "🗂️",
    challenges: [
      {
        title: "Duplicate a file",
        instructions: "Copy welcome.txt to a new file called welcome-backup.txt.",
        hint: "Try: cp welcome.txt welcome-backup.txt",
        xp: 20,
        check: () => {
          const node = getNode([...HOME_PATH, "welcome-backup.txt"]);
          return !!node && node.type === "file";
        },
      },
      {
        title: "Rename a file",
        instructions: "Rename welcome-backup.txt to backup.txt.",
        hint: "Try: mv welcome-backup.txt backup.txt",
        xp: 20,
        check: () => !nodeExists([...HOME_PATH, "welcome-backup.txt"]) && nodeExists([...HOME_PATH, "backup.txt"]),
      },
      {
        title: "Clean up",
        instructions: "Delete backup.txt.",
        hint: "Try: rm backup.txt",
        xp: 20,
        check: () => !nodeExists([...HOME_PATH, "backup.txt"]),
      },
      {
        title: "Read a file",
        instructions: "Print the contents of welcome.txt.",
        hint: "Try: cat welcome.txt",
        xp: 15,
        check: (cmdName, args) => cmdName === "cat" && args[0] === "welcome.txt",
      },
      {
        title: "Write to a file",
        instructions: 'Use echo to write "Hello there" into a new file called greeting.txt.',
        hint: 'Try: echo "Hello there" > greeting.txt',
        xp: 20,
        check: () => {
          const node = getNode([...HOME_PATH, "greeting.txt"]);
          return !!node && node.type === "file" && node.content.includes("Hello there");
        },
      },
    ],
  },
  {
    id: "search-inspect",
    title: "Search & Inspect",
    icon: "🔍",
    challenges: [
      {
        title: "Find a file",
        instructions: 'Use find to locate a file named "app.js" anywhere in your home folder.',
        hint: "Try: find ~ -name app.js",
        xp: 20,
        check: (cmdName, args, outputItems) =>
          cmdName === "find" && outputItems.some((line) => typeof line === "string" && line.includes("app.js")),
      },
      {
        title: "Search inside a file",
        instructions: 'Move into projects/website, then use grep to search app.js for the word "TODO".',
        hint: "Try: cd projects/website, then grep TODO app.js",
        xp: 25,
        check: (cmdName, args, outputItems) =>
          cmdName === "grep" && outputItems.some((line) => typeof line === "string" && line.includes("TODO")),
      },
      {
        title: "List everything",
        instructions: "Use find to list every file and folder inside your projects folder, with no name filter.",
        hint: "Try: find ~/projects",
        xp: 20,
        check: (cmdName, args) =>
          cmdName === "find" &&
          args[0] &&
          !args.includes("-name") &&
          arraysEqual(resolvePath(cwd, args[0]), [...HOME_PATH, "projects"]),
      },
    ],
  },
  {
    id: "claude-code-workflows",
    title: "Claude Code Workflows",
    icon: "🤖",
    challenges: [
      {
        title: "Open your project",
        instructions: "Navigate into projects/website, like you would before starting a Claude Code session.",
        hint: "Try: cd projects/website",
        xp: 20,
        check: () => arraysEqual(cwd, [...HOME_PATH, "projects", "website"]),
      },
      {
        title: "Check what is there",
        instructions: "List the files so you know what Claude Code will be working with.",
        hint: "Try: ls",
        xp: 15,
        check: (cmdName) => cmdName === "ls" && arraysEqual(cwd, [...HOME_PATH, "projects", "website"]),
      },
      {
        title: "Add a new file",
        instructions: "Create a new file called styles.css for Claude Code to fill in later.",
        hint: "Try: touch styles.css",
        xp: 20,
        check: () => nodeExists([...cwd, "styles.css"]),
      },
      {
        title: "Leave yourself a note",
        instructions: 'Use echo to add "// needs review" to the end of app.js, without erasing what is already there.',
        hint: 'Try: echo "// needs review" >> app.js',
        xp: 25,
        check: () => {
          const node = getNode([...cwd, "app.js"]);
          return !!node && node.content.includes("TODO") && node.content.includes("needs review");
        },
      },
      {
        title: "Confirm the change",
        instructions: "Print app.js to confirm your note was added.",
        hint: "Try: cat app.js",
        xp: 15,
        check: (cmdName, args) => cmdName === "cat" && args[0] === "app.js",
      },
    ],
  },
  {
    id: "file-organization",
    title: "File Organization Workflows",
    icon: "🗃️",
    challenges: [
      {
        title: "Start an archive",
        instructions: 'Create a folder called "archive" in your home directory.',
        hint: "Try: mkdir archive",
        xp: 20,
        check: () => {
          const node = getNode([...HOME_PATH, "archive"]);
          return !!node && node.type === "dir";
        },
      },
      {
        title: "Move it over",
        instructions: "Move documents/notes.txt into your new archive folder.",
        hint: "Try: mv documents/notes.txt archive/notes.txt",
        xp: 25,
        check: () =>
          nodeExists([...HOME_PATH, "archive", "notes.txt"]) && !nodeExists([...HOME_PATH, "documents", "notes.txt"]),
      },
      {
        title: "Double check",
        instructions: "List what is inside the archive folder to confirm notes.txt made it.",
        hint: "Try: ls archive",
        xp: 15,
        check: (cmdName, args, outputItems) =>
          cmdName === "ls" && outputItems.some((line) => typeof line === "string" && line.includes("notes.txt")),
      },
      {
        title: "Clean slate",
        instructions: "Delete the now empty documents folder.",
        hint: "Try: rm -r documents",
        xp: 20,
        check: () => !nodeExists([...HOME_PATH, "documents"]),
      },
      {
        title: "Final check",
        instructions: "List your home directory to confirm archive is there and documents is gone.",
        hint: "Try: cd ~ then ls",
        xp: 15,
        check: (cmdName, args, outputItems) =>
          cmdName === "ls" && outputItems.some((line) => typeof line === "string" && line.includes("archive")),
      },
    ],
  },
  {
    id: "power-moves",
    title: "Terminal Power Moves",
    icon: "⚡",
    challenges: [
      {
        title: "Peek without moving",
        instructions: "Without changing directories, print the contents of projects/website/index.html.",
        hint: "Try: cat projects/website/index.html",
        xp: 20,
        check: (cmdName, args, outputItems) =>
          cmdName === "cat" && outputItems.some((line) => typeof line === "string" && line.includes("Hello")),
      },
      {
        title: "Search by pattern",
        instructions: "Use find to locate every HTML file anywhere in your home folder.",
        hint: 'Try: find ~ -name "*.html"',
        xp: 25,
        check: (cmdName, args, outputItems) =>
          cmdName === "find" && outputItems.some((line) => typeof line === "string" && line.includes(".html")),
      },
      {
        title: "Grep from afar",
        instructions: "Without moving into that folder, use grep to check app.js for the word TODO.",
        hint: "Try: grep TODO projects/website/app.js",
        xp: 25,
        check: (cmdName, args, outputItems) =>
          cmdName === "grep" && outputItems.some((line) => typeof line === "string" && line.includes("TODO")),
      },
      {
        title: "Duplicate in place",
        instructions: "Copy projects/website/index.html to a new file called projects/website/index-backup.html.",
        hint: "Try: cp projects/website/index.html projects/website/index-backup.html",
        xp: 20,
        check: () => nodeExists([...HOME_PATH, "projects", "website", "index-backup.html"]),
      },
      {
        title: "Tidy up",
        instructions: "Delete the backup file you just made.",
        hint: "Try: rm projects/website/index-backup.html",
        xp: 15,
        check: () => !nodeExists([...HOME_PATH, "projects", "website", "index-backup.html"]),
      },
    ],
  },
];

const TERMINAL_ACHIEVEMENTS = {
  "first-command": { icon: "⌨️", name: "First Command", description: "Ran your first terminal command." },
  explorer: { icon: "🧭", name: "Explorer", description: "Used cd to move around 5 times." },
  "terminal-novice": { icon: "🥉", name: "Terminal Novice", description: "Completed Terminal Basics." },
  "file-handler": { icon: "🗂️", name: "File Handler", description: "Completed File Management." },
  detective: { icon: "🔍", name: "Detective", description: "Completed Search & Inspect." },
  "claude-code-ready": { icon: "🤖", name: "Claude Code Ready", description: "Completed Claude Code Workflows." },
  organizer: { icon: "🗃️", name: "Organizer", description: "Completed File Organization Workflows." },
  "power-user": { icon: "⚡", name: "Power User", description: "Completed every challenge set." },
};

const TERMINAL_PROGRESS_KEY = "aied-terminal-progress";

function loadTerminalProgress() {
  try {
    const raw = localStorage.getItem(TERMINAL_PROGRESS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through to defaults
  }
  return { xp: 0, completedChallenges: [], completedSets: [], achievements: [], cdCount: 0, usedAnyCommand: false };
}

function saveTerminalProgress() {
  localStorage.setItem(
    TERMINAL_PROGRESS_KEY,
    JSON.stringify({
      xp: terminalProgress.xp,
      completedChallenges: terminalProgress.completedChallenges,
      completedSets: terminalProgress.completedSets,
      achievements: terminalProgress.achievements,
      cdCount: terminalStats.cdCount,
      usedAnyCommand: terminalStats.usedAnyCommand,
    })
  );
}

let terminalProgress = loadTerminalProgress();
let terminalStats = { cdCount: terminalProgress.cdCount || 0, usedAnyCommand: terminalProgress.usedAnyCommand || false };

function maybeAwardAchievement(id) {
  if (id === "explorer" && terminalStats.cdCount < 5) return;
  if (terminalProgress.achievements.includes(id)) return;
  terminalProgress.achievements.push(id);
  saveTerminalProgress();
  if (terminalMode === "guided" || terminalMode === "freeplay") {
    const def = TERMINAL_ACHIEVEMENTS[id];
    if (def) appendOutputLine(`🏆 Achievement unlocked: ${def.name}!`, "terminal-line-success");
  }
}

let terminalMode = "guided";
let currentSetId = null;
let currentChallengeIndex = 0;

function isSetUnlocked(setIndex) {
  if (setIndex === 0) return true;
  return terminalProgress.completedSets.includes(terminalChallengeSets[setIndex - 1].id);
}

function showTerminalHome() {
  terminalHomeView.removeAttribute("hidden");
  terminalActiveView.setAttribute("hidden", "");
}

function showTerminalActiveView() {
  terminalHomeView.setAttribute("hidden", "");
  terminalActiveView.removeAttribute("hidden");
}

function renderTerminalHome() {
  terminalXpDisplay.textContent = terminalProgress.xp;

  terminalAchievementsEl.innerHTML = "";
  Object.entries(TERMINAL_ACHIEVEMENTS).forEach(([id, def]) => {
    const unlocked = terminalProgress.achievements.includes(id);
    const badge = document.createElement("span");
    badge.className = "terminal-badge" + (unlocked ? "" : " locked");
    badge.textContent = def.icon;
    badge.title = `${def.name}: ${def.description}${unlocked ? "" : " (locked)"}`;
    terminalAchievementsEl.appendChild(badge);
  });

  terminalSetList.innerHTML = "";
  terminalChallengeSets.forEach((set, index) => {
    const unlocked = isSetUnlocked(index);
    const isComplete = terminalProgress.completedSets.includes(set.id);
    const doneCount = set.challenges.filter((_, ci) => terminalProgress.completedChallenges.includes(`${set.id}:${ci}`)).length;

    const card = document.createElement("button");
    card.className = "tree-card";
    card.disabled = !unlocked;
    card.addEventListener("click", () => openTerminalChallengeSet(set.id));

    const iconEl = document.createElement("span");
    iconEl.className = "tree-card-icon";
    iconEl.textContent = isComplete ? "⭐" : set.icon;

    const body = document.createElement("span");
    body.className = "tree-card-body";

    const titleEl = document.createElement("span");
    titleEl.className = "tree-card-title";
    titleEl.textContent = set.title;

    const subtitleEl = document.createElement("span");
    subtitleEl.className = "tree-card-subtitle";
    subtitleEl.textContent = unlocked ? `${set.challenges.length} challenges` : "Locked, finish the set above first";

    const progressEl = document.createElement("span");
    progressEl.className = "tree-card-progress";
    progressEl.textContent = `${doneCount}/${set.challenges.length} complete`;

    body.appendChild(titleEl);
    body.appendChild(subtitleEl);
    body.appendChild(progressEl);
    card.appendChild(iconEl);
    card.appendChild(body);
    terminalSetList.appendChild(card);
  });
}

function resetTerminalSession() {
  vfsRoot = makeDefaultVFS();
  cwd = [...HOME_PATH];
  commandHistoryList = [];
  historyPointer = 0;
  clearOutput();
  updatePromptDisplay();
  appendOutputLine('This is a simulated terminal. It never touches your real computer. Type "help" to get started.', "");
}

function openTerminalChallengeSet(setId) {
  const set = terminalChallengeSets.find((s) => s.id === setId);
  if (!set) return;

  currentSetId = setId;
  currentChallengeIndex = set.challenges.findIndex((_, ci) => !terminalProgress.completedChallenges.includes(`${setId}:${ci}`));
  if (currentChallengeIndex === -1) currentChallengeIndex = 0;

  terminalMode = "guided";
  setCardTheme("terminal");
  resetTerminalSession();
  terminalChallengePanel.removeAttribute("hidden");
  terminalFreeplayBanner.setAttribute("hidden", "");
  loadCurrentChallenge();
  showScreen("terminal");
  showTerminalActiveView();
  terminalInput.focus();
}

function loadCurrentChallenge() {
  const set = terminalChallengeSets.find((s) => s.id === currentSetId);
  const challenge = set.challenges[currentChallengeIndex];
  terminalChallengeProgress.textContent = `${set.title}: challenge ${currentChallengeIndex + 1} of ${set.challenges.length}`;
  terminalChallengeTitle.textContent = challenge.title;
  terminalChallengeInstructions.textContent = challenge.instructions;
  terminalHintText.textContent = challenge.hint;
  terminalHintText.setAttribute("hidden", "");
  terminalHintBtn.textContent = "💡 Show hint";
}

function checkChallengeProgress(cmdName, args, outputItems) {
  const set = terminalChallengeSets.find((s) => s.id === currentSetId);
  if (!set) return;
  const challenge = set.challenges[currentChallengeIndex];
  if (!challenge) return;

  const key = `${currentSetId}:${currentChallengeIndex}`;
  if (terminalProgress.completedChallenges.includes(key)) return;

  let passed = false;
  try {
    passed = challenge.check(cmdName, args, outputItems);
  } catch {
    passed = false;
  }
  if (!passed) return;

  terminalProgress.completedChallenges.push(key);
  terminalProgress.xp += challenge.xp;
  saveTerminalProgress();
  appendOutputLine(`✅ Challenge complete! +${challenge.xp} XP`, "terminal-line-success");

  if (currentChallengeIndex < set.challenges.length - 1) {
    currentChallengeIndex += 1;
    loadCurrentChallenge();
  } else {
    if (!terminalProgress.completedSets.includes(set.id)) {
      terminalProgress.completedSets.push(set.id);
      saveTerminalProgress();
    }
    if (set.id === "basics") maybeAwardAchievement("terminal-novice");
    if (set.id === "file-management") maybeAwardAchievement("file-handler");
    if (set.id === "search-inspect") maybeAwardAchievement("detective");
    if (set.id === "claude-code-workflows") maybeAwardAchievement("claude-code-ready");
    if (set.id === "file-organization") maybeAwardAchievement("organizer");
    if (terminalChallengeSets.every((s) => terminalProgress.completedSets.includes(s.id))) {
      maybeAwardAchievement("power-user");
    }

    terminalChallengeProgress.textContent = `${set.title}, complete!`;
    terminalChallengeTitle.textContent = "🎉 Set complete!";
    terminalChallengeInstructions.textContent = "Great work. Head back to try the next challenge set, or keep exploring here in free play.";
    terminalHintBtn.setAttribute("hidden", "");
    terminalHintText.setAttribute("hidden", "");
  }
}

terminalHintBtn.addEventListener("click", () => {
  terminalHintText.removeAttribute("hidden");
});

terminalFreeplayBtn.addEventListener("click", () => {
  terminalMode = "freeplay";
  currentSetId = null;
  resetTerminalSession();
  terminalChallengePanel.setAttribute("hidden", "");
  terminalFreeplayBanner.removeAttribute("hidden");
  showTerminalActiveView();
  terminalInput.focus();
});

terminalActiveBackBtn.addEventListener("click", () => {
  renderTerminalHome();
  showTerminalHome();
});

terminalBackBtn.addEventListener("click", () => {
  setCardTheme(null);
  renderTreeSelect();
  showScreen("trees");
});

terminalResetBtn.addEventListener("click", () => {
  if (terminalMode === "guided" && currentSetId) {
    currentChallengeIndex = terminalChallengeSets
      .find((s) => s.id === currentSetId)
      .challenges.findIndex((_, ci) => !terminalProgress.completedChallenges.includes(`${currentSetId}:${ci}`));
    if (currentChallengeIndex === -1) currentChallengeIndex = 0;
    resetTerminalSession();
    loadCurrentChallenge();
  } else {
    resetTerminalSession();
  }
});

renderTreeSelect();
