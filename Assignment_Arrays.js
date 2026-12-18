console.log("     ******Array Scenario Based Questions******     ");
/*          1. Employee Management System 
Scenario: 
A company stores employee names in an array. 
Question: 
Declare an array with employee names "Rahul", "Priya", "Amit" and 
perform the following operations: 
1. Add "Sneha" to the employee list  
2. Remove the last employee from the list  
3. Add "Manager" at the beginning of the list  
4. Remove the first employee from the list                      */
console.log("----- 1. Employee Management System ------")
let employeeList = ["Rahul", "Priya", "Amit"];
console.log("Employee List: ",employeeList);
console.log("Employee count:",employeeList.length);

console.log("1. Add Sneha to the employee list");
let empNewlist = employeeList.push('Sneha');
console.log("Updated employee list: ",employeeList);
console.log("Employee count:",employeeList.length);

console.log("2. Remove the last employee from the list ");
let remLast = employeeList.pop();
console.log("Updated employee list: ",employeeList);
console.log("Employee count:",employeeList.length);

console.log("3. Add Manager at the beginning of the list ");
let addBeginning = employeeList.unshift("Manager");
console.log("Updated employee list: ",employeeList);
console.log("Employee count:",employeeList.length);

console.log("4. Remove the first employee from the list  ")
let remFirst = employeeList.shift();
console.log("Updated employee list: ",employeeList);
console.log("Employee count:",employeeList.length);

/*      2. Shopping Cart Application 
Scenario: 
An e-commerce website manages products in a shopping cart. 
Question: 
Declare an array with "Mobile", "Laptop", "Mouse" and: 
1. Add "Keyboard" to the cart  
2. Display all products in reverse order  
3. Convert all cart items into a single string separated by " | "           */
console.log("----- 2. Shopping Cart Application -----");
let productsCart = ["Mobile", "Laptop", "Mouse"]
console.log("Products in cart:",productsCart);
console.log("Products count:",productsCart.length);

console.log("1. Add Keyboard to the cart ");
let addNew = productsCart.push("Key board");
console.log("Products in cart:",productsCart);
console.log("Products count:",productsCart.length);

console.log("2. Display all products in reverse order ");
console.log("Products in reverser order in cart:",productsCart.reverse());

console.log("3. Convert all cart items into a single string separated by |");
let cartString = productsCart.join('|');
console.log("After converting cart items into a single sring:",cartString);

/*      3. Browser Tabs Automation 
Scenario: 
A browser automation framework tracks currently opened tabs. 
Question: 
Declare an array with "Google", "YouTube", "ChatGPT" and: 
1. Close the last opened tab  
2. Add "GitHub" as the first tab  
3. Display tabs in reverse order                */
console.log("------ 3. Browser Tabs Automation ------");
let openTabs = ["Google", "YouTube", "ChatGPT"]
console.log("All open tabs:",openTabs);
console.log("Count of open tabs:",openTabs.length);

console.log("1. Close the last opened tab ");
let lastTab = openTabs.pop();
console.log("Remaining open tabs:",openTabs);
console.log("Count of open tabs:",openTabs.length);

console.log("2. Add GitHub as the first tab ");
let addTab = openTabs.unshift('GitHub');
console.log("All open tabs:",openTabs);
console.log("Count of open tabs:",openTabs.length);

console.log("3. Display tabs in reverse order  ");
console.log(openTabs.reverse());

/*4. Food Delivery Orders 
Scenario: 
A food delivery application maintains current orders. 
Question: 
Declare an array with "Pizza", "Burger", "Pasta" and: 
1. Add "Sandwich" to the orders  
2. Remove the first order  
3. Display all orders as a comma-separated string                   */
console.log("------ 4. Food Delivery Orders ------ ");
let orderList = ["Pizza", "Burger", "Pasta"];
console.log("Food devlivery order list:",orderList);
console.log("Count of items in order: ",orderList.length);

console.log("1. Add Sandwich to the orders ");
let addNew1 = orderList.push("Sandwich");
console.log("Updated order list:",orderList);
console.log("Count of items in order: ",orderList.length);

console.log("2. Remove the first order  ");
let remOrd = orderList.shift();
console.log("Updated order list:",orderList);
console.log("Count of items in order: ",orderList.length);

console.log("3. Display all orders as a comma-separated string ");
let strOrder = orderList.join(',');
console.log("Updated order list:",strOrder);

/*      5. Student Attendance System 
Scenario: 
A school application maintains student attendance. 
Question: 
Declare an array with "Ankit", "Riya", "Karan" and: 
1. Add "Neha" at the beginning  
2. Remove the last student from the list  
3. Create a separate copy of the attendance list            */
console.log("------5. Student Attendance System ------")
let studRegister = ["Ankit", "Riya", "Karan"];
console.log("Student names: ",studRegister);
console.log("Students strength: ",studRegister.length);

console.log("1. Add Neha at the beginning ");
let newStd = studRegister.unshift("Neha");
console.log("Student names: ",studRegister);
console.log("Students strength: ",studRegister.length);

console.log("2. Remove the last student from the list ");
let remstd = studRegister.pop();
console.log("Student names: ",studRegister);
console.log("Students strength: ",studRegister.length);

console.log("3. Create a separate copy of the attendance list  ")
let studRegister2 = [...studRegister];
console.log("Student names from copy of Register: ",studRegister2);
console.log("Students strength: ",studRegister2.length);

/*      6. QA Test Case Management 
Scenario: 
A QA engineer stores executed test cases. 
Question: 
Declare an array with "LoginTest", "PaymentTest", "SearchTest" and: 
1. Create another copy of the same array  
2. Extract only the first 2 test cases  
3. Display test cases in reverse order              */
console.log("------6. QA Test Case Management ------")
let testScenarios = ["LoginTest", "PaymentTest", "SearchTest"];
console.log("Test scenarios:",testScenarios);
console.log("Total count of test scenarios:",testScenarios.length);

console.log("1. Create another copy of the same array")
let testScenarios2 = [...testScenarios]
console.log("Copy of Test scenarios:",testScenarios2);
console.log("Total count of new test scenarios:",testScenarios2.length);

console.log("2. Extract only the first 2 test cases  ")
let firstTwo = testScenarios.pop();
console.log("Copy of Test scenarios:",testScenarios);
console.log("Total count of new test scenarios:",testScenarios.length);

console.log("3. Display test cases in reverse order");
console.log(testScenarios.reverse());

/*  7. Movie Recommendation App 
Scenario: 
A movie application stores recommended movies. 
Question: 
Declare an array with "Inception", "Avatar", "Titanic" and: 
1. Add "Interstellar" to the movie list  
2. Replace "Titanic" with "Jawan"  
3. Convert all movie names into a single string separated by "-"            */
console.log("------7. Movie Recommendation App------")
let movieNames = ["Inception", "Avatar", "Titanic"];
console.log("Movie list:",movieNames);
console.log("Number of movies:",movieNames.length);

console.log("1. Add Interstellar to the movie list");
let addMovie1 = movieNames.push("Interstellar");
console.log("Updated Movie list:",movieNames);
console.log("Number of movies:",movieNames.length);

console.log("2. Replace Titanic with Jawan");
let Replace1 = movieNames.splice(2,1,'Jawan');
console.log("Updated Movie list:",movieNames);
console.log("Number of movies:",movieNames.length);

console.log("3. Convert all movie names into a single string separated by -")
let joinMovies = movieNames.join('-');
console.log(joinMovies);
console.log(typeof joinMovies);

/*8. Product Inventory Management 
Scenario: 
An admin manages product inventory. 
Question: 
Declare an array with "Mobile", "Laptop", "Tablet", "Camera" and: 
1. Remove "Tablet" from inventory  
2. Add "Smart Watch" after "Laptop"  
3. Create a duplicate copy of updated inventory                 */
console.log("------8. Product Inventory Management ------");
let productInventory = ["Mobile", "Laptop", "Tablet", "Camera"];
console.log("Product inventory list:",productInventory);
console.log("Number of items in inventory",productInventory.length);

console.log("1. Remove Tablet from inventory")
let removeItem = productInventory.splice(2,1);
console.log("Updated Product inventory list:",productInventory);
console.log("Number of items in inventory",productInventory.length);

console.log("2. Add Smart Watch after Laptop");
let addItem = productInventory.splice(2,0,'Smart Watch');
console.log("Updated Product inventory list:",productInventory);
console.log("Number of items in inventory",productInventory.length);

console.log("3. Create a duplicate copy of updated inventory");
let copyofInventory = [...productInventory];
console.log("Copy of Updated Product Inventory:",copyofInventory)

/*9. Online Course Platform 
Scenario: 
An online learning platform stores enrolled courses. 
Question: 
Declare an array with "JavaScript", "Playwright", "Cypress" and: 
1. Remove the first course  
2. Add "TypeScript" at the beginning  
3. Extract only the last 2 courses  */
console.log("---9. Online Course Platform ---")
let onlineCourses = ["JavaScript", "Playwright", "Cypress"];
console.log("Online course list:",onlineCourses);
console.log("Number of courses:",onlineCourses.length);

console.log("1. Remove the first course")
let removeCourse = onlineCourses.shift();
console.log("Online course list:",onlineCourses);
console.log("Number of courses:",onlineCourses.length);

console.log("2. Add TypeScript at the beginning");
let addCourse = onlineCourses.unshift('TypeScript');
console.log("Online course list:",onlineCourses);
console.log("Number of courses:",onlineCourses.length);

console.log("3. Extract only the last 2 courses");
console.log(onlineCourses.slice(1));

/* 10. Music Playlist Application 
Scenario: 
A music app stores favorite songs. 
Question: 
Declare an array with "Song1", "Song2", "Song3" and: 
1. Display playlist in reverse order  
2. Remove the last song  
3. Add "NewSong" at the beginning  
4. Convert playlist into a single string  */
console.log("------10. Music Playlist Application------");
let Playlist1 = ["Song1", "Song2", "Song3"];
console.log("Mysic playlist:",Playlist1);
console.log("Number of songs in the playlist:",Playlist1.length);

console.log("1. Display playlist in reverse order");
console.log(Playlist1.reverse());

console.log("2. Remove the last song");
let remSong = Playlist1.pop();
console.log("Updated Mysic playlist:",Playlist1);
console.log("Number of songs in the playlist:",Playlist1.length);

console.log("3. Add NewSong at the beginning");
let addSong = Playlist1.unshift('Newsong');
console.log("Updated Mysic playlist:",Playlist1);
console.log("Number of songs in the playlist:",Playlist1.length);

console.log("4. Convert playlist into a single string");
let convertString = (Playlist1.join(","));
console.log(convertString);
console.log("Type of playlist is",typeof convertString);

/* 11. Bug Tracking System 
Scenario: 
A software team tracks bugs using arrays. 
Question: 
Declare an array with "Bug101", "Bug102", "Bug103" and: 
1. Add "Bug104"  
2. Remove "Bug102"  
3. Create a copy of the bug list  */
console.log("------11. Bug Tracking System ------");
let bugList = ["Bug101", "Bug102", "Bug103"];
console.log("Bug list:",bugList);
console.log("Number of bugs:",bugList.length);

console.log("1. Add Bug104");
let addBug = bugList.push('Bug104');
console.log("Updated Bug list:",bugList);
console.log("Number of bugs:",bugList.length);

console.log("2. Remove Bug102");
let remBug = bugList.splice(1,1);
console.log("Updated Bug list:",bugList);
console.log("Number of bugs:",bugList.length);

console.log("3. Create a copy of the bug list");
let CopyBuglist = [...bugList];
console.log("Copy of Bug list:",CopyBuglist);

/* 12. Daily Tasks Planner 
Scenario: 
A task planner application stores daily tasks. 
Question: 
Declare an array with "Wake Up", "Exercise", "Study" and: 
1. Add "Meeting" to the task list  
2. Remove the first task  
3. Reverse all tasks  
4. Display all tasks in a single string separated by " -> "                 */
console.log("------12. Daily Tasks Planner ------")
let dailyTasks = ["Wake Up", "Exercise", "Study"];
console.log("Daily Tasks:",dailyTasks);
console.log("Number of Tasks:",dailyTasks.length);

console.log("1. Add Meeting to the task list");
let addTask = dailyTasks.push('Meeting');
console.log("Updated Daily Tasks:",dailyTasks);
console.log("Number of Tasks:",dailyTasks.length);

console.log("2. Remove the first task");
let remTask = dailyTasks.shift()
console.log("Updated Daily Tasks:",dailyTasks);
console.log("Number of Tasks:",dailyTasks.length);

console.log("3. Reverse all tasks");
console.log(dailyTasks.reverse());

console.log("4. Display all tasks in a single string separated by ->");
let taskString = dailyTasks.join("->");
console.log(taskString);
console.log("type of converted daily tasks is:",typeof taskString);


/*      13. Mobile Contacts List 
Scenario: 
A mobile app stores contact names. 
Question: 
Declare an array with "Ram", "Shyam", "Mohan" and: 
1. Add "Sita" at the beginning  
2. Remove the last contact  
3. Extract only the first 2 contacts        */
console.log("------13. Mobile Contacts List------");
let mobileContacts = ["Ram", "Shyam", "Mohan"];
console.log("List of Mobile contacts: ",mobileContacts);
console.log("Number of contacts in mobile: ",mobileContacts.length);

console.log("1. Add Sita at the beginning  ");
let addContact = mobileContacts.unshift('Sita');
console.log("Updated Mobile contacts: ",mobileContacts);
console.log("Number of contacts in mobile: ",mobileContacts.length);

console.log("2. Remove the last contact");
let remContact = mobileContacts.pop();
console.log("Updated Mobile contacts: ",mobileContacts);
console.log("Number of contacts in mobile: ",mobileContacts.length);

console.log("3. Extract only the first 2 contacts");
console.log(mobileContacts.slice(0,2));
/*      14. Sports Team Selection 
Scenario: 
A coach manages selected players. 
Question: 
Declare an array with "Virat", "Rohit", "Gill" and: 
1. Add "Hardik" to the team  
2. Replace "Gill" with "KL Rahul"  
3. Display players in reverse order                 */
console.log("------14. Sports Team Selection------");
let teamPlayers = ["Virat", "Rohit", "Gill"];
console.log("Team players list:",teamPlayers);
console.log("Count of team palyers:",teamPlayers.length);

console.log("1. Add Hardik to the team");
let addPlayer = teamPlayers.push('Hardik');
console.log("Updated team players list:",teamPlayers);
console.log("Count of team palyers:",teamPlayers.length);

console.log("2. Replace Gill with KL Rahul");
let replacePlayer = teamPlayers.splice(2,1,'KL Rahul');
console.log("Updated team players list:",teamPlayers);
console.log("Count of team palyers:",teamPlayers.length);

console.log("3. Display players in reverse order");
console.log(teamPlayers.reverse());

/*          15. Real-Time Automation Framework Scenario 
Scenario: 
An automation framework stores failed test names. 
Question: 
Declare an array with "LoginFail", "CheckoutFail", "SearchFail" and: 
1. Add "ProfileFail"  
2. Remove the first failed test  
3. Create another copy of the failed tests array  
4. Extract only the first 2 failed tests  
5. Replace "CheckoutFail" with "PaymentFail"  
6. Convert all failures into a single comma-separated string            */
console.log("15. Real-Time Automation Framework Scenario ")
let failTests = ["LoginFail", "CheckoutFail", "SearchFail"];
console.log("Failed test names:",failTests);
console.log("Count of fail tests",failTests.length);

console.log("1. Add ProfileFail");
let addTest = failTests.push('ProfileFail');
console.log("Updated Failed test names:",failTests);
console.log("Count of fail tests",failTests.length);

console.log("2. Remove the first failed test");
let remTest = failTests.shift();
console.log("Updated Failed test names:",failTests);
console.log("Count of fail tests",failTests.length);

console.log("3. Create another copy of the failed tests array")
let copyFailTest = [...failTests];
console.log("Copy of fail tests",copyFailTest);
console.log("Count of fail tests:",copyFailTest.length)

console.log("4. Extract only the first 2 failed tests");
console.log(failTests.slice(0,2));

console.log("5. Replace CheckoutFail with PaymentFail");
let replaceTests = failTests.splice(0,1,'PaymentFail');
console.log("Updated Failed test names:",failTests);
console.log("Count of fail tests",failTests.length);

console.log("6. Convert all failures into a single comma-separated string");
let converFailString = failTests.join(',');
console.log("Updated Failed test names:",converFailString);
console.log("Type of Converted fail tests from array to:",typeof converFailString);































