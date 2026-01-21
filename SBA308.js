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

/*  Program Specifications:

A CourseInfo object, which looks like this:
{
  "id": number,
  "name": string,
}

An AssignmentGroup object, which looks like this:
{
  "id": number,
  "name": string,
  // the ID of the course the assignment group belongs to
  "course_id": number,
  // the percentage weight of the entire assignment group
  "group_weight": number,
  "assignments": [AssignmentInfo],
}

Each AssignmentInfo object within the assignments array looks like this:
{
  "id": number,
  "name": string,
  // the due date for the assignment
  "due_at": Date string,
  // the maximum points possible for the assignment
  "points_possible": number,
}

An array of LearnerSubmission objects, which each look like this:
{
    "learner_id": number,
    "assignment_id": number,
    "submission": {
      "submitted_at": Date string,
      "score": number
    }
}
*/

