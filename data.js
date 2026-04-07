const courses = [
  { name: "Artificial Intelligence", id: "C111", dept: "Computer", faculty: "Dr. Kulkarni", credits: 4 },
  { name: "Machine Learning", id: "C112", dept: "IT", faculty: "Prof. Sharma", credits: 4 },
  { name: "Software Engineering", id: "C113", dept: "Computer", faculty: "Dr. Patil", credits: 3 },
  { name: "Web Development", id: "C114", dept: "IT", faculty: "Prof. Mehta", credits: 3 },
  { name: "Data Mining", id: "C115", dept: "Computer", faculty: "Dr. Singh", credits: 4 },
  { name: "Cloud Computing", id: "C116", dept: "IT", faculty: "Prof. Nair", credits: 3 },

  { name: "Computer Networks", id: "C117", dept: "Computer", faculty: "Dr. Verma", credits: 4 },
  { name: "Operating Systems", id: "C118", dept: "IT", faculty: "Prof. Desai", credits: 4 },
  { name: "Database Management", id: "C119", dept: "Computer", faculty: "Dr. Shah", credits: 3 },
  { name: "Cyber Security", id: "C120", dept: "IT", faculty: "Prof. Kuldeep", credits: 3 },
  { name: "Big Data Analytics", id: "C121", dept: "Computer", faculty: "Dr. Patankar", credits: 4 },
  { name: "Mobile App Development", id: "C122", dept: "IT", faculty: "Prof. Joshi", credits: 3 },

  { name: "Internet of Things", id: "C123", dept: "Electronics", faculty: "Dr. Mehta", credits: 4 },
  { name: "Embedded Systems", id: "C124", dept: "Electronics", faculty: "Prof. Iyer", credits: 3 },
  { name: "Digital Signal Processing", id: "C125", dept: "Electronics", faculty: "Dr. Nair", credits: 4 },
  { name: "Thermodynamics", id: "C126", dept: "Mechanical", faculty: "Dr. Singh", credits: 4 },
  { name: "Fluid Mechanics", id: "C127", dept: "Mechanical", faculty: "Prof. Yadav", credits: 3 },
  { name: "Engineering Mechanics", id: "C128", dept: "Mechanical", faculty: "Dr. Kumar", credits: 3 },

  { name: "Structural Analysis", id: "C129", dept: "Civil", faculty: "Prof. Patil", credits: 4 },
  { name: "Surveying", id: "C130", dept: "Civil", faculty: "Dr. Pawar", credits: 3 },
  { name: "Geotechnical Engineering", id: "C131", dept: "Civil", faculty: "Prof. More", credits: 4 },
  { name: "Environmental Engineering", id: "C132", dept: "Civil", faculty: "Dr. Kulkarni", credits: 3 },

  { name: "Mathematics I", id: "C133", dept: "Basic Science", faculty: "Prof. Sharma", credits: 4 },
  { name: "Physics", id: "C134", dept: "Basic Science", faculty: "Dr. Iyer", credits: 3 },
  { name: "Chemistry", id: "C135", dept: "Basic Science", faculty: "Prof. Shah", credits: 3 }
];



const students = [
  { id: 101, name: "Rahul Patil", branch: "Computer", year: "1st", email: "rahul@gmail.com", attendance: "85%" },
  { id: 102, name: "Priya Sharma", branch: "IT", year: "2nd", email: "priya@gmail.com", attendance: "90%" },
  { id: 103, name: "Amit Verma", branch: "Mechanical", year: "3rd", email: "amit@gmail.com", attendance: "78%" },
  { id: 104, name: "Sneha Kulkarni", branch: "Electronics", year: "1st", email: "sneha@gmail.com", attendance: "88%" },
  { id: 105, name: "Rohit Singh", branch: "Civil", year: "4th", email: "rohit@gmail.com", attendance: "82%" },

  { id: 106, name: "Anjali Mehta", branch: "Computer", year: "2nd", email: "anjali@gmail.com", attendance: "91%" },
  { id: 107, name: "Vikas Yadav", branch: "Mechanical", year: "3rd", email: "vikas@gmail.com", attendance: "75%" },
  { id: 108, name: "Pooja Singh", branch: "IT", year: "1st", email: "pooja@gmail.com", attendance: "87%" },
  { id: 109, name: "Karan Patel", branch: "Civil", year: "4th", email: "karan@gmail.com", attendance: "80%" },
  { id: 110, name: "Neha Verma", branch: "Electronics", year: "2nd", email: "neha@gmail.com", attendance: "89%" },

  { id: 111, name: "Ritesh Kumar", branch: "Computer", year: "3rd", email: "ritesh@gmail.com", attendance: "76%" },
  { id: 112, name: "Snehal Patil", branch: "IT", year: "1st", email: "snehal@gmail.com", attendance: "92%" },
  { id: 113, name: "Arjun Sharma", branch: "Mechanical", year: "2nd", email: "arjun@gmail.com", attendance: "74%" },
  { id: 114, name: "Komal Jain", branch: "Electronics", year: "3rd", email: "komal@gmail.com", attendance: "88%" },
  { id: 115, name: "Yash Thakur", branch: "Civil", year: "1st", email: "yash@gmail.com", attendance: "81%" },

  { id: 116, name: "Aakash Gupta", branch: "Computer", year: "4th", email: "aakash@gmail.com", attendance: "85%" },
  { id: 117, name: "Nikita Deshmukh", branch: "IT", year: "2nd", email: "nikita@gmail.com", attendance: "93%" },
  { id: 118, name: "Manish Singh", branch: "Mechanical", year: "3rd", email: "manish@gmail.com", attendance: "72%" },
  { id: 119, name: "Divya Shah", branch: "Electronics", year: "1st", email: "divya@gmail.com", attendance: "90%" },
  { id: 120, name: "Sagar Pawar", branch: "Civil", year: "2nd", email: "sagar@gmail.com", attendance: "79%" },

  { id: 121, name: "Meena Iyer", branch: "Computer", year: "3rd", email: "meena@gmail.com", attendance: "95%" },
  { id: 122, name: "Rohan Das", branch: "IT", year: "4th", email: "rohan@gmail.com", attendance: "84%" },
  { id: 123, name: "Harsh Vardhan", branch: "Mechanical", year: "1st", email: "harsh@gmail.com", attendance: "70%" },
  { id: 124, name: "Payal Agarwal", branch: "Electronics", year: "2nd", email: "payal@gmail.com", attendance: "91%" },
  { id: 125, name: "Deepak Mishra", branch: "Civil", year: "3rd", email: "deepak@gmail.com", attendance: "77%" },

  { id: 126, name: "Tanvi Joshi", branch: "Computer", year: "1st", email: "tanvi@gmail.com", attendance: "94%" },
  { id: 127, name: "Aditya Kulkarni", branch: "IT", year: "2nd", email: "aditya@gmail.com", attendance: "86%" },
  { id: 128, name: "Kavya Nair", branch: "Mechanical", year: "3rd", email: "kavya@gmail.com", attendance: "83%" },
  { id: 129, name: "Siddharth Roy", branch: "Electronics", year: "4th", email: "siddharth@gmail.com", attendance: "88%" },
  { id: 130, name: "Ankit Jain", branch: "Civil", year: "1st", email: "ankit@gmail.com", attendance: "73%" },

  { id: 131, name: "Shruti Desai", branch: "Computer", year: "2nd", email: "shruti@gmail.com", attendance: "92%" },
  { id: 132, name: "Mohit Bansal", branch: "IT", year: "3rd", email: "mohit@gmail.com", attendance: "81%" },
  { id: 133, name: "Riya Kapoor", branch: "Mechanical", year: "4th", email: "riya@gmail.com", attendance: "84%" },
  { id: 134, name: "Nikhil Patil", branch: "Electronics", year: "1st", email: "nikhil@gmail.com", attendance: "82%" },
  { id: 135, name: "Sonal Gupta", branch: "Civil", year: "2nd", email: "sonal@gmail.com", attendance: "87%" }
];



const attendance = [
  { id: 101, name: "Rahul Patil", subject: "Data Structures", total: 40, present: 34, percent: "85%" },
  { id: 102, name: "Priya Sharma", subject: "DBMS", total: 40, present: 36, percent: "90%" },
  { id: 103, name: "Amit Verma", subject: "Thermodynamics", total: 40, present: 30, percent: "75%" },
  { id: 104, name: "Sneha Kulkarni", subject: "Digital Electronics", total: 40, present: 35, percent: "88%" },
  { id: 105, name: "Rohit Singh", subject: "Surveying", total: 40, present: 33, percent: "82%" },

  { id: 106, name: "Anjali Mehta", subject: "Operating Systems", total: 40, present: 37, percent: "92%" },
  { id: 107, name: "Vikas Yadav", subject: "Fluid Mechanics", total: 40, present: 30, percent: "75%" },
  { id: 108, name: "Pooja Singh", subject: "Computer Networks", total: 40, present: 35, percent: "88%" },
  { id: 109, name: "Karan Patel", subject: "Structural Analysis", total: 40, present: 32, percent: "80%" },
  { id: 110, name: "Neha Verma", subject: "Microprocessors", total: 40, present: 36, percent: "90%" },

  { id: 111, name: "Ritesh Kumar", subject: "Data Structures", total: 40, present: 30, percent: "75%" },
  { id: 112, name: "Snehal Patil", subject: "DBMS", total: 40, present: 37, percent: "93%" },
  { id: 113, name: "Arjun Sharma", subject: "Thermodynamics", total: 40, present: 28, percent: "70%" },
  { id: 114, name: "Komal Jain", subject: "Digital Electronics", total: 40, present: 35, percent: "88%" },
  { id: 115, name: "Yash Thakur", subject: "Surveying", total: 40, present: 32, percent: "80%" },

  { id: 116, name: "Aakash Gupta", subject: "Operating Systems", total: 40, present: 34, percent: "85%" },
  { id: 117, name: "Nikita Deshmukh", subject: "Computer Networks", total: 40, present: 38, percent: "95%" },
  { id: 118, name: "Manish Singh", subject: "Fluid Mechanics", total: 40, present: 29, percent: "73%" },
  { id: 119, name: "Divya Shah", subject: "Microprocessors", total: 40, present: 36, percent: "90%" },
  { id: 120, name: "Sagar Pawar", subject: "Structural Analysis", total: 40, present: 31, percent: "78%" },

  { id: 121, name: "Meena Iyer", subject: "Data Structures", total: 40, present: 38, percent: "95%" },
  { id: 122, name: "Rohan Das", subject: "DBMS", total: 40, present: 34, percent: "85%" },
  { id: 123, name: "Harsh Vardhan", subject: "Thermodynamics", total: 40, present: 28, percent: "70%" },
  { id: 124, name: "Payal Agarwal", subject: "Digital Electronics", total: 40, present: 36, percent: "90%" },
  { id: 125, name: "Deepak Mishra", subject: "Surveying", total: 40, present: 30, percent: "75%" },

  { id: 126, name: "Tanvi Joshi", subject: "Operating Systems", total: 40, present: 38, percent: "95%" },
  { id: 127, name: "Aditya Kulkarni", subject: "Computer Networks", total: 40, present: 34, percent: "85%" },
  { id: 128, name: "Kavya Nair", subject: "Fluid Mechanics", total: 40, present: 33, percent: "83%" },
  { id: 129, name: "Siddharth Roy", subject: "Microprocessors", total: 40, present: 35, percent: "88%" },
  { id: 130, name: "Ankit Jain", subject: "Structural Analysis", total: 40, present: 29, percent: "73%" },

  { id: 131, name: "Shruti Desai", subject: "Data Structures", total: 40, present: 37, percent: "92%" },
  { id: 132, name: "Mohit Bansal", subject: "DBMS", total: 40, present: 32, percent: "80%" },
  { id: 133, name: "Riya Kapoor", subject: "Thermodynamics", total: 40, present: 34, percent: "85%" },
  { id: 134, name: "Nikhil Patil", subject: "Digital Electronics", total: 40, present: 33, percent: "83%" },
  { id: 135, name: "Sonal Gupta", subject: "Surveying", total: 40, present: 35, percent: "88%" }
];



const fees = [
  { id: 101, name: "Rahul Patil", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 102, name: "Priya Sharma", total: 50000, paid: 30000, pending: 20000, status: "Pending" },
  { id: 103, name: "Amit Verma", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 104, name: "Sneha Kulkarni", total: 50000, paid: 25000, pending: 25000, status: "Pending" },
  { id: 105, name: "Rohit Singh", total: 50000, paid: 50000, pending: 0, status: "Paid" },

  { id: 106, name: "Anjali Mehta", total: 50000, paid: 20000, pending: 30000, status: "Pending" },
  { id: 107, name: "Vikas Yadav", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 108, name: "Pooja Singh", total: 50000, paid: 30000, pending: 20000, status: "Pending" },
  { id: 109, name: "Karan Patel", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 110, name: "Neha Verma", total: 50000, paid: 20000, pending: 30000, status: "Pending" },

  { id: 111, name: "Ritesh Kumar", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 112, name: "Snehal Patil", total: 50000, paid: 25000, pending: 25000, status: "Pending" },
  { id: 113, name: "Arjun Sharma", total: 50000, paid: 20000, pending: 30000, status: "Pending" },
  { id: 114, name: "Komal Jain", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 115, name: "Yash Thakur", total: 50000, paid: 30000, pending: 20000, status: "Pending" },

  { id: 116, name: "Aakash Gupta", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 117, name: "Nikita Deshmukh", total: 50000, paid: 20000, pending: 30000, status: "Pending" },
  { id: 118, name: "Manish Singh", total: 50000, paid: 30000, pending: 20000, status: "Pending" },
  { id: 119, name: "Divya Shah", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 120, name: "Sagar Pawar", total: 50000, paid: 25000, pending: 25000, status: "Pending" },

  { id: 121, name: "Meena Iyer", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 122, name: "Rohan Das", total: 50000, paid: 30000, pending: 20000, status: "Pending" },
  { id: 123, name: "Harsh Vardhan", total: 50000, paid: 20000, pending: 30000, status: "Pending" },
  { id: 124, name: "Payal Agarwal", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 125, name: "Deepak Mishra", total: 50000, paid: 25000, pending: 25000, status: "Pending" },

  { id: 126, name: "Tanvi Joshi", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 127, name: "Aditya Kulkarni", total: 50000, paid: 30000, pending: 20000, status: "Pending" },
  { id: 128, name: "Kavya Nair", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 129, name: "Siddharth Roy", total: 50000, paid: 20000, pending: 30000, status: "Pending" },
  { id: 130, name: "Ankit Jain", total: 50000, paid: 25000, pending: 25000, status: "Pending" },

  { id: 131, name: "Shruti Desai", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 132, name: "Mohit Bansal", total: 50000, paid: 30000, pending: 20000, status: "Pending" },
  { id: 133, name: "Riya Kapoor", total: 50000, paid: 50000, pending: 0, status: "Paid" },
  { id: 134, name: "Nikhil Patil", total: 50000, paid: 25000, pending: 25000, status: "Pending" },
  { id: 135, name: "Sonal Gupta", total: 50000, paid: 50000, pending: 0, status: "Paid" }
];



const exams = [
  { id: 101, name: "Rahul Patil", subject: "Data Structures", marks: 85, grade: "A", result: "Pass" },
  { id: 102, name: "Priya Sharma", subject: "DBMS", marks: 92, grade: "A+", result: "Pass" },
  { id: 103, name: "Amit Verma", subject: "Thermodynamics", marks: 45, grade: "C", result: "Fail" },
  { id: 104, name: "Sneha Kulkarni", subject: "Digital Electronics", marks: 78, grade: "B+", result: "Pass" },
  { id: 105, name: "Rohit Singh", subject: "Surveying", marks: 82, grade: "A", result: "Pass" },

  { id: 106, name: "Anjali Mehta", subject: "Operating Systems", marks: 90, grade: "A+", result: "Pass" },
  { id: 107, name: "Vikas Yadav", subject: "Fluid Mechanics", marks: 60, grade: "B", result: "Pass" },
  { id: 108, name: "Pooja Singh", subject: "Computer Networks", marks: 88, grade: "A", result: "Pass" },
  { id: 109, name: "Karan Patel", subject: "Structural Analysis", marks: 70, grade: "B+", result: "Pass" },
  { id: 110, name: "Neha Verma", subject: "Microprocessors", marks: 80, grade: "A", result: "Pass" },

  { id: 111, name: "Ritesh Kumar", subject: "Data Structures", marks: 55, grade: "B", result: "Pass" },
  { id: 112, name: "Snehal Patil", subject: "DBMS", marks: 91, grade: "A+", result: "Pass" },
  { id: 113, name: "Arjun Sharma", subject: "Thermodynamics", marks: 38, grade: "D", result: "Fail" },
  { id: 114, name: "Komal Jain", subject: "Digital Electronics", marks: 75, grade: "B+", result: "Pass" },
  { id: 115, name: "Yash Thakur", subject: "Surveying", marks: 68, grade: "B", result: "Pass" },

  { id: 116, name: "Aakash Gupta", subject: "Operating Systems", marks: 84, grade: "A", result: "Pass" },
  { id: 117, name: "Nikita Deshmukh", subject: "Computer Networks", marks: 95, grade: "A+", result: "Pass" },
  { id: 118, name: "Manish Singh", subject: "Fluid Mechanics", marks: 50, grade: "B", result: "Pass" },
  { id: 119, name: "Divya Shah", subject: "Microprocessors", marks: 89, grade: "A", result: "Pass" },
  { id: 120, name: "Sagar Pawar", subject: "Structural Analysis", marks: 72, grade: "B+", result: "Pass" },

  { id: 121, name: "Meena Iyer", subject: "Data Structures", marks: 96, grade: "A+", result: "Pass" },
  { id: 122, name: "Rohan Das", subject: "DBMS", marks: 84, grade: "A", result: "Pass" },
  { id: 123, name: "Harsh Vardhan", subject: "Thermodynamics", marks: 35, grade: "D", result: "Fail" },
  { id: 124, name: "Payal Agarwal", subject: "Digital Electronics", marks: 91, grade: "A+", result: "Pass" },
  { id: 125, name: "Deepak Mishra", subject: "Surveying", marks: 60, grade: "B", result: "Pass" },

  { id: 126, name: "Tanvi Joshi", subject: "Operating Systems", marks: 95, grade: "A+", result: "Pass" },
  { id: 127, name: "Aditya Kulkarni", subject: "Computer Networks", marks: 86, grade: "A", result: "Pass" },
  { id: 128, name: "Kavya Nair", subject: "Fluid Mechanics", marks: 83, grade: "A", result: "Pass" },
  { id: 129, name: "Siddharth Roy", subject: "Microprocessors", marks: 87, grade: "A", result: "Pass" },
  { id: 130, name: "Ankit Jain", subject: "Structural Analysis", marks: 40, grade: "C", result: "Fail" },

  { id: 131, name: "Shruti Desai", subject: "Data Structures", marks: 92, grade: "A+", result: "Pass" },
  { id: 132, name: "Mohit Bansal", subject: "DBMS", marks: 82, grade: "A", result: "Pass" },
  { id: 133, name: "Riya Kapoor", subject: "Thermodynamics", marks: 85, grade: "A", result: "Pass" },
  { id: 134, name: "Nikhil Patil", subject: "Digital Electronics", marks: 83, grade: "A", result: "Pass" },
  { id: 135, name: "Sonal Gupta", subject: "Surveying", marks: 86, grade: "A", result: "Pass" }
];


const reports = [
  { id: 101, name: "Rahul Patil", attendance: "85%", fees: "Paid", marks: 85, result: "Pass" },
  { id: 102, name: "Priya Sharma", attendance: "90%", fees: "Pending", marks: 92, result: "Pass" },
  { id: 103, name: "Amit Verma", attendance: "75%", fees: "Paid", marks: 45, result: "Fail" },
  { id: 104, name: "Sneha Kulkarni", attendance: "88%", fees: "Pending", marks: 78, result: "Pass" },
  { id: 105, name: "Rohit Singh", attendance: "82%", fees: "Paid", marks: 82, result: "Pass" },

  { id: 106, name: "Anjali Mehta", attendance: "92%", fees: "Pending", marks: 90, result: "Pass" },
  { id: 107, name: "Vikas Yadav", attendance: "75%", fees: "Paid", marks: 60, result: "Pass" },
  { id: 108, name: "Pooja Singh", attendance: "88%", fees: "Pending", marks: 88, result: "Pass" },
  { id: 109, name: "Karan Patel", attendance: "80%", fees: "Paid", marks: 70, result: "Pass" },
  { id: 110, name: "Neha Verma", attendance: "90%", fees: "Pending", marks: 80, result: "Pass" },

  { id: 111, name: "Ritesh Kumar", attendance: "75%", fees: "Paid", marks: 55, result: "Pass" },
  { id: 112, name: "Snehal Patil", attendance: "93%", fees: "Pending", marks: 91, result: "Pass" },
  { id: 113, name: "Arjun Sharma", attendance: "70%", fees: "Pending", marks: 38, result: "Fail" },
  { id: 114, name: "Komal Jain", attendance: "88%", fees: "Paid", marks: 75, result: "Pass" },
  { id: 115, name: "Yash Thakur", attendance: "80%", fees: "Pending", marks: 68, result: "Pass" },

  { id: 116, name: "Aakash Gupta", attendance: "85%", fees: "Paid", marks: 84, result: "Pass" },
  { id: 117, name: "Nikita Deshmukh", attendance: "95%", fees: "Pending", marks: 95, result: "Pass" },
  { id: 118, name: "Manish Singh", attendance: "73%", fees: "Pending", marks: 50, result: "Pass" },
  { id: 119, name: "Divya Shah", attendance: "90%", fees: "Paid", marks: 89, result: "Pass" },
  { id: 120, name: "Sagar Pawar", attendance: "78%", fees: "Pending", marks: 72, result: "Pass" },

  { id: 121, name: "Meena Iyer", attendance: "95%", fees: "Paid", marks: 96, result: "Pass" },
  { id: 122, name: "Rohan Das", attendance: "85%", fees: "Pending", marks: 84, result: "Pass" },
  { id: 123, name: "Harsh Vardhan", attendance: "70%", fees: "Pending", marks: 35, result: "Fail" },
  { id: 124, name: "Payal Agarwal", attendance: "90%", fees: "Paid", marks: 91, result: "Pass" },
  { id: 125, name: "Deepak Mishra", attendance: "75%", fees: "Pending", marks: 60, result: "Pass" },

  { id: 126, name: "Tanvi Joshi", attendance: "95%", fees: "Paid", marks: 95, result: "Pass" },
  { id: 127, name: "Aditya Kulkarni", attendance: "85%", fees: "Pending", marks: 86, result: "Pass" },
  { id: 128, name: "Kavya Nair", attendance: "83%", fees: "Paid", marks: 83, result: "Pass" },
  { id: 129, name: "Siddharth Roy", attendance: "88%", fees: "Pending", marks: 87, result: "Pass" },
  { id: 130, name: "Ankit Jain", attendance: "73%", fees: "Pending", marks: 40, result: "Fail" },

  { id: 131, name: "Shruti Desai", attendance: "92%", fees: "Paid", marks: 92, result: "Pass" },
  { id: 132, name: "Mohit Bansal", attendance: "80%", fees: "Pending", marks: 82, result: "Pass" },
  { id: 133, name: "Riya Kapoor", attendance: "85%", fees: "Paid", marks: 85, result: "Pass" },
  { id: 134, name: "Nikhil Patil", attendance: "83%", fees: "Pending", marks: 83, result: "Pass" },
  { id: 135, name: "Sonal Gupta", attendance: "88%", fees: "Paid", marks: 86, result: "Pass" }
];