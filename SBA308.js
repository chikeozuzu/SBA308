//  SBA 308

/*  Minimum Requirements for the Skill Based Assessment (SBA) 308:

    Declare variables properly using let and const where appropriate.
    Use operators to perform calculations on variables and literals.
    Use at least two if/else statements to control program flow. Optionally, use at least one switch statement.
    Use try/catch statements to manage potential errors in the code, such as incorrectly formatted or typed data being fed into your program.
    Utilize at least two different types of loops.
    Utilize at least one loop control keyword such as break or continue.
    Create and/or manipulate arrays and objects.
    Demonstrate the retrieval, manipulation, and removal of items in an array or properties in an object.
    Use functions to handle repeated tasks.
    Program outputs processed data as described
    Ensure that the program runs without errors (comment out things that do not work, and explain your blockers).
*/

//  Program Specifications:

// Sample Data
const courseInfo = {
  id: 101,
  name: "Introduction to Programming",
};
const assignmentGroup = {
  id: 201,
  name: "Fundamentals of Programming",
  course_id: 101,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500
    }
  ]
};
const learnerSubmissions = [
  {
    learner_id: 301,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
        score: 45
    }
  },
  {
    learner_id: 301,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-26",
        score: 130
    }
  },
  {
    learner_id: 302,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
        score: 45
    }
  },
  {
    learner_id: 302,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-26",
        score: 130
    }
  },
  {
    learner_id: 302,
    assignment_id: 3,
    submission: {
        submitted_at: "3156-11-16",
        score: 450
    }
  }
];
// Main Function
