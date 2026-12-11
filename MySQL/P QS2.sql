/* Practice Qs
Qs:  Create a table to store student info (roll_no, name, city, marks).
Insert following data in the table :
110, "adam", "Delhi", 76 
108, "bob", "Mumbai", 65 
124, "casey", "Pune", 94 
112, "duke", "Pune", 80 */

CREATE TABLE student (
rollno INT PRIMARY KEY,
name VARCHAR(30),
city VARCHAR(50),
marks INT
);

INSERT INTO student
(rollno, name, city, marks)
VALUES
(110, "adam", "Delhi", 76), 
(108, "bob", "Mumbai", 65) ,
(124, "casey", "Pune", 94) ,
(112, "duke", "Pune", 80);

SELECT * FROM student;

/* Practice Qs
- Select all student who scored 75+
- Find names of all cities whare student are from
- Find the maximum marks of students from each city 
- Find the average of the class
- Add a new column grade, assign grade such that :
	marks > 80, grade = O 
    marks 70-80, grade = A 
    marks 60-70, grade = B 
*/

SELECT * FROM student
WHERE marks > 75;

SELECT DISTINCT city
FROM student;

-- anther way 
SELECT city 
FROM student
GROUP BY city;

SELECT city, max(marks)
FROM student
GROUP BY city;

SELECT avg(marks)
FROM student;

ALTER TABLE student
ADD COLUMN grade VARCHAR(2);

UPDATE student
SET grade = "O"
WHERE marks >= 80;

UPDATE student
SET grade = "A"
WHERE marks >= 70 AND marks < 80;

UPDATE student
SET grade = "B"
WHERE marks >= 60 AND marks < 70;

SELECT * FROM student;






