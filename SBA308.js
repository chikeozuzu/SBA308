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
function getLearnerData(courseInfo, assignmentGroup, learnerSubmissions) {
  const results = [];
  const currentDate = new Date();
    try {
    // Validate AssignmentGroup course_id
    if (assignmentGroup.course_id !== courseInfo.id) {
      throw new Error("Invalid input: AssignmentGroup does not belong to the specified CourseInfo.");
    }
    // Create a map for quick assignment lookup
    const assignmentMap = new Map();
    assignmentGroup.assignments.forEach(assignment => {
      assignmentMap.set(assignment.id, assignment);
    });
    // Process each learner submission
    const learnerMap = new Map();
    learnerSubmissions.forEach(submission => {
      const assignment = assignmentMap.get(submission.assignment_id);
      if (!assignment) return;
        const dueDate = new Date(assignment.due_at);
        const submittedDate = new Date(submission.submission.submitted_at);
        const isLate = submittedDate > dueDate;
        const score = isLate ? submission.submission.score * 0.9 : submission.submission.score;
        const learner = learnerMap.get(submission.learner_id) || {
          id: submission.learner_id,
          scores: {}
        };
        learner.scores[assignment.id] = score;
        learnerMap.set(submission.learner_id, learner);
    });
    // Calculate averages and build results
    learnerMap.forEach(learner => {
      let totalScore = 0;
      let totalPointsPossible = 0;
      Object.entries(learner.scores).forEach(([assignmentId, score]) => {
        const assignment = assignmentMap.get(parseInt(assignmentId));
        if (assignment && new Date(assignment.due_at) > currentDate) {
          totalScore += score;
          totalPointsPossible += assignment.points_possible;
        }
      });
      results.push({
        id: learner.id,
        avg: totalPointsPossible ? (totalScore / totalPointsPossible) : 0,
        scores: learner.scores
      });
    });
  } catch (error) {
    console.error("Error processing data:", error.message);
  } 
    return results;
}
// Execute the function with sample data
const learnerData = getLearnerData(courseInfo, assignmentGroup, learnerSubmissions);
console.log(learnerData);


// Note: The third assignment's due date is in the future relative to the current date.
// Therefore, it will not be included in the average or the keyed dictionary of scores.