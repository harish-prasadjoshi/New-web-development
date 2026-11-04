[2, 4, 6].every((el) => el%2 == 0); //true
[2, 4, 6, 5].every((el) => el%2 == 0); //false

//some
[1, 2, 3, 4].some((el) => (el%2==0)); //true
[1, 3].some((el) => (el%2==0)); //false