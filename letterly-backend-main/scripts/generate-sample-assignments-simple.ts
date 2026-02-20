#!/usr/bin/env ts-node

import { Client } from 'pg';
import { config } from 'dotenv';

// Load environment variables
config();

// Only allow running in development environment
if (process.env.NODE_ENV !== 'development') {
  console.error('❌ This script can only be run in development environment.');
  console.error('   Set NODE_ENV=development to run this script.');
  process.exit(1);
}

// Parse command line arguments
const args = process.argv.slice(2);
const mode = args[0] || 'generate'; // 'generate' or 'assign-students'

// Database connection
const dbConfig = {
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  ssl: process.env.DATABASE_HOST ? { rejectUnauthorized: false } : false,
};

// Assignment status constants
const ASSIGNMENT_OVERALL_STATUS_TYPE = {
  DRAFT_1: 1,
  FEEDBACK_1: 2,
  DRAFT_2: 3,
  FEEDBACK_2: 4,
  DRAFT_3: 5,
  FEEDBACK_3: 6,
  DRAFT_4: 7,
  FEEDBACK_4: 8,
  DRAFT_5: 9,
  FEEDBACK_5: 10,
  DRAFT_6: 11,
  FEEDBACK_6: 12,
  DRAFT_7: 13,
  FEEDBACK_7: 14,
  TO_BE_PUBLISHED: 15,
  PUBLISHED: 16,
  NOT_STARTED: 17,
  PLAGIARIZED: 18,
  COMPLETED: 19,
  PROCESSING: 20,
};

const SUBMISSION_STATUS_TYPE = {
  WORKING: 1,
  SUBMITTED: 2,
  FEEDBACK_RECEIVED: 3,
  COMPLETE: 4,
  NOT_STARTED: 5,
};

const SUBMISSION_TYPE = {
  DRAFT_1: 1,
  FEEDBACK_1: 2,
  DRAFT_2: 3,
  FEEDBACK_2: 4,
  DRAFT_3: 5,
  FEEDBACK_3: 6,
  DRAFT_4: 7,
  FEEDBACK_4: 8,
  DRAFT_5: 9,
  FEEDBACK_5: 10,
};

const assignmentTemplates = [
  {
    names: [
      'Persuasive Essay: Climate Change Solutions',
      'Argumentative Essay: Social Media Impact',
      "Analytical Essay: Shakespeare's Hamlet",
      'Compare and Contrast: Democracy vs Autocracy',
      'Cause and Effect: Economic Inequality',
      'Research Essay: Artificial Intelligence Ethics',
      'Narrative Essay: Personal Growth Experience',
      'Expository Essay: Renewable Energy Sources',
    ],
    instructions:
      'Write a well-structured essay with clear thesis, supporting arguments, and proper citations. Use at least 3 credible sources.',
    descriptions: [
      'This assignment challenges students to develop critical thinking skills through structured argumentation.',
      'Students will demonstrate their ability to analyze complex topics and present coherent viewpoints.',
      'This essay assignment focuses on research skills and academic writing conventions.',
    ],
    type: 1, // ESSAY
    classification: 2, // ANALYTICAL
  },
  {
    names: [
      'Grammar Workshop: Advanced Punctuation',
      'Vocabulary Builder: Academic Terms',
      'Reading Comprehension: Scientific Articles',
      'Writing Mechanics: Paragraph Structure',
      'Literature Analysis: Character Development',
      'Poetry Workshop: Figurative Language',
      'Creative Writing: Short Story Elements',
      'Research Skills: Source Evaluation',
    ],
    instructions:
      'Complete all exercises in the worksheet. Show your work and provide explanations for your answers.',
    descriptions: [
      'This worksheet provides targeted practice in essential language arts skills.',
      'Students will reinforce their understanding through guided exercises and examples.',
      'This assignment helps build foundational skills through structured practice.',
    ],
    type: 2, // WORKSHEET
    classification: 1, // NEWS
  },
];

const sampleEssayContent = JSON.stringify({
  content: JSON.stringify([
    {
      type: 'paragraph',
      children: [
        {
          text: `# Climate Change Solutions Essay

## Introduction
Climate change represents one of the most pressing challenges of our time, requiring immediate and comprehensive action from individuals, governments, and organizations worldwide.

## Body Paragraph 1: Renewable Energy
The transition to renewable energy sources such as solar, wind, and hydroelectric power is crucial for reducing greenhouse gas emissions. According to recent studies, renewable energy could provide up to 90% of the emission reductions needed in the energy sector.

## Body Paragraph 2: Policy Changes
Government policies play a vital role in addressing climate change through carbon pricing, emissions standards, and investment in clean technology research and development.

## Body Paragraph 3: Individual Actions
While systemic change is necessary, individual actions such as reducing energy consumption, choosing sustainable transportation, and supporting environmentally responsible businesses contribute to the overall effort.

## Conclusion
Addressing climate change requires a multi-faceted approach combining technological innovation, policy reform, and individual responsibility to create a sustainable future for generations to come.`,
        },
      ],
    },
  ]),
});

const sampleWorksheetContent = JSON.stringify({
  content: JSON.stringify([
    {
      type: 'paragraph',
      children: [
        {
          text: `# Grammar Workshop Submission

## Exercise 1: Punctuation
1. The weather was beautiful; however, we decided to stay inside.
2. My favorite books include: "To Kill a Mockingbird," "1984," and "Pride and Prejudice."
3. She asked, "Are you coming to the party tonight?"

## Exercise 2: Sentence Structure
1. Complex sentence: Although it was raining, we went for a walk.
2. Compound sentence: I wanted to go shopping, but the stores were closed.
3. Simple sentence: The cat slept peacefully on the windowsill.

## Exercise 3: Vocabulary
1. Ubiquitous - existing everywhere
2. Ephemeral - lasting for a short time
3. Paradigm - a typical example or pattern`,
        },
      ],
    },
  ]),
});

const sampleFeedbackContent = JSON.stringify({
  content: JSON.stringify([
    {
      type: 'paragraph',
      children: [
        {
          text: 'Great work on this assignment! Your analysis shows strong understanding of the topic. Consider expanding on your second argument with more specific examples. Overall, this demonstrates excellent progress in your writing skills.',
          bold: false,
          color: '#d73527',
        },
      ],
    },
  ]),
});

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomDate(start: Date, end: Date): Date {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime()),
  );
}

function getRandomWeekNumber(): number {
  return Math.floor(Math.random() * 16) + 1; // Weeks 1-16
}

async function loadDatabaseData(client: Client) {
  console.log('Loading database entities...');

  const [
    organizationsResult,
    studentsResult,
    classTopicsResult,
    assignmentTypesResult,
    assignmentClassificationsResult,
    readingDifficultyLevelsResult,
    assignmentOverallStatusTypesResult,
    submissionStatusTypesResult,
    submissionTypesResult,
    languagesResult,
  ] = await Promise.all([
    client.query('SELECT * FROM organization LIMIT 10'),
    client.query(`
      SELECT u.*, o.id as org_id FROM "user" u 
      JOIN organization o ON u."organizationId" = o.id 
      JOIN user_type ut ON u."userTypeId" = ut.id 
      WHERE ut.id = 1 
      LIMIT 50
    `), // 1 = STUDENT user type
    client.query(`
      SELECT ct.*, c.id as class_id, c."className", c."organizationId" 
      FROM class_topic ct 
      JOIN class c ON ct."classId" = c.id 
      WHERE ct.active = true 
      LIMIT 20
    `),
    client.query('SELECT * FROM assignment_type'),
    client.query('SELECT * FROM assignment_classification'),
    client.query('SELECT * FROM reading_difficulty_level'),
    client.query('SELECT * FROM assignment_overall_status_type'),
    client.query('SELECT * FROM submission_status_type'),
    client.query('SELECT * FROM submission_type'),
    client.query('SELECT * FROM language'),
  ]);

  console.log(
    `Found ${studentsResult.rows.length} students, ${classTopicsResult.rows.length} class topics`,
  );

  return {
    organizations: organizationsResult.rows,
    students: studentsResult.rows,
    classTopics: classTopicsResult.rows,
    assignmentTypes: assignmentTypesResult.rows,
    assignmentClassifications: assignmentClassificationsResult.rows,
    readingDifficultyLevels: readingDifficultyLevelsResult.rows,
    assignmentOverallStatusTypes: assignmentOverallStatusTypesResult.rows,
    submissionStatusTypes: submissionStatusTypesResult.rows,
    submissionTypes: submissionTypesResult.rows,
    languages: languagesResult.rows,
  };
}

async function createAssignment(
  client: Client,
  entities: any,
  template: (typeof assignmentTemplates)[0],
) {
  const classTopic = getRandomElement(entities.classTopics);
  const language = getRandomElement(entities.languages);

  const now = new Date();
  const dueDate = getRandomDate(
    new Date(now.getTime() + 1000 * 60 * 60 * 24), // Tomorrow
    new Date(now.getTime() + 1000 * 60 * 60 * 24 * 30), // 30 days from now
  );

  const assignmentName = getRandomElement(template.names);
  const assignmentDescription = getRandomElement(template.descriptions);
  const readingDifficultyLevel = getRandomElement(
    entities.readingDifficultyLevels,
  );
  const dueDateWeek = getRandomWeekNumber();
  const maxRounds = Math.floor(Math.random() * 3) + 2; // 2-4 rounds
  const publishingAllowed = Math.random() > 0.3; // 70% chance
  const turnAroundTime = Math.floor(Math.random() * 5) + 1; // 1-5 days
  const order = Math.floor(Math.random() * 100);

  const result = await client.query(
    `
    INSERT INTO assignment (
      "languageId", "classTopicId", "assignmentTypeId", "assignmentClassificationId",
      "assignmentName", "assignmentInstructions", "assignmentDescription",
      "lastSave", "dueDate", "dueDateWeek", "readingDifficultyLevelId",
      "maxRounds", "publishingAllowed", "turnAroundTime", "order", "draft",
      "createdAt", "updatedAt"
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
    RETURNING *
  `,
    [
      (language as any).id,
      (classTopic as any).id,
      template.type,
      template.classification,
      assignmentName,
      template.instructions,
      assignmentDescription,
      now,
      dueDate,
      dueDateWeek,
      (readingDifficultyLevel as any).id,
      maxRounds,
      publishingAllowed,
      turnAroundTime,
      order,
      false, // draft
      now,
      now,
    ],
  );

  return result.rows[0];
}

async function createAssignmentStatus(
  client: Client,
  entities: any,
  assignment: any,
  student: any,
) {
  // Random status selection with realistic distribution
  const statusWeights = [
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED, weight: 10 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_1, weight: 15 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_1, weight: 15 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_2, weight: 12 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_2, weight: 12 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_3, weight: 8 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_3, weight: 8 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.COMPLETED, weight: 10 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.TO_BE_PUBLISHED, weight: 5 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.PUBLISHED, weight: 3 },
    { status: ASSIGNMENT_OVERALL_STATUS_TYPE.PLAGIARIZED, weight: 2 },
  ];

  const totalWeight = statusWeights.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;
  let selectedStatus = ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED;

  for (const item of statusWeights) {
    random -= item.weight;
    if (random <= 0) {
      selectedStatus = item.status;
      break;
    }
  }

  const submissionStatusWeights = [
    { status: SUBMISSION_STATUS_TYPE.NOT_STARTED, weight: 20 },
    { status: SUBMISSION_STATUS_TYPE.WORKING, weight: 25 },
    { status: SUBMISSION_STATUS_TYPE.SUBMITTED, weight: 25 },
    { status: SUBMISSION_STATUS_TYPE.FEEDBACK_RECEIVED, weight: 20 },
    { status: SUBMISSION_STATUS_TYPE.COMPLETE, weight: 10 },
  ];

  const totalSubmissionWeight = submissionStatusWeights.reduce(
    (sum, item) => sum + item.weight,
    0,
  );
  let randomSubmission = Math.random() * totalSubmissionWeight;
  let selectedSubmissionStatus = SUBMISSION_STATUS_TYPE.NOT_STARTED;

  for (const item of submissionStatusWeights) {
    randomSubmission -= item.weight;
    if (randomSubmission <= 0) {
      selectedSubmissionStatus = item.status;
      break;
    }
  }

  const result = await client.query(
    `
    INSERT INTO assignment_status (
      "assignmentId", "userId", "assignmentOverallStatusTypeId", "submissionStatusTypeId",
      "createdAt", "updatedAt"
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `,
    [
      assignment.id,
      student.id,
      selectedStatus,
      selectedSubmissionStatus,
      new Date(),
      new Date(),
    ],
  );

  return result.rows[0];
}

async function createSubmissions(
  client: Client,
  entities: any,
  assignment: any,
  assignmentStatus: any,
  student: any,
) {
  const overallStatusId = assignmentStatus.assignmentOverallStatusTypeId;

  // Only create submissions for assignments that have started
  if (overallStatusId === ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED) {
    return;
  }

  // Determine which submissions to create based on overall status
  const statusSubmissionMap: Record<
    number,
    Array<{ type: number; isStudent: boolean; closed: boolean; round: number }>
  > = {
    [ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_1]: [
      {
        type: SUBMISSION_TYPE.DRAFT_1,
        isStudent: true,
        closed: false,
        round: 1,
      },
    ],
    [ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_1]: [
      {
        type: SUBMISSION_TYPE.DRAFT_1,
        isStudent: true,
        closed: true,
        round: 1,
      },
      {
        type: SUBMISSION_TYPE.FEEDBACK_1,
        isStudent: false,
        closed: false,
        round: 1,
      },
    ],
    [ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_2]: [
      {
        type: SUBMISSION_TYPE.DRAFT_1,
        isStudent: true,
        closed: true,
        round: 1,
      },
      {
        type: SUBMISSION_TYPE.FEEDBACK_1,
        isStudent: false,
        closed: true,
        round: 1,
      },
      {
        type: SUBMISSION_TYPE.DRAFT_2,
        isStudent: true,
        closed: false,
        round: 2,
      },
    ],
    [ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_2]: [
      {
        type: SUBMISSION_TYPE.DRAFT_1,
        isStudent: true,
        closed: true,
        round: 1,
      },
      {
        type: SUBMISSION_TYPE.FEEDBACK_1,
        isStudent: false,
        closed: true,
        round: 1,
      },
      {
        type: SUBMISSION_TYPE.DRAFT_2,
        isStudent: true,
        closed: true,
        round: 2,
      },
      {
        type: SUBMISSION_TYPE.FEEDBACK_2,
        isStudent: false,
        closed: false,
        round: 2,
      },
    ],
    [ASSIGNMENT_OVERALL_STATUS_TYPE.COMPLETED]: [
      {
        type: SUBMISSION_TYPE.DRAFT_1,
        isStudent: true,
        closed: true,
        round: 1,
      },
      {
        type: SUBMISSION_TYPE.FEEDBACK_1,
        isStudent: false,
        closed: true,
        round: 1,
      },
      {
        type: SUBMISSION_TYPE.DRAFT_2,
        isStudent: true,
        closed: true,
        round: 2,
      },
      {
        type: SUBMISSION_TYPE.FEEDBACK_2,
        isStudent: false,
        closed: true,
        round: 2,
      },
    ],
  };

  const submissionsConfig = statusSubmissionMap[overallStatusId] || [];

  let latestSubmissionId: number | null = null;
  let latestFeedbackId: number | null = null;

  for (const config of submissionsConfig) {
    const baseDate = new Date(assignment.dueDate);
    const submissionDate = new Date(
      baseDate.getTime() - 1000 * 60 * 60 * 24 * Math.random() * 7, // Up to 7 days before due date
    );

    const feedbackDueDate = new Date(
      submissionDate.getTime() +
        1000 * 60 * 60 * 24 * assignment.turnAroundTime,
    );

    // Get content based on assignment type and submission type
    let autosaveContent;
    if (config.isStudent) {
      autosaveContent =
        assignment.assignmentTypeId === 1
          ? sampleEssayContent
          : sampleWorksheetContent;
    } else {
      autosaveContent = sampleFeedbackContent;
    }

    const result = await client.query(
      `
      INSERT INTO submission (
        "organizationId", "assignmentId", "studentId", "submissionTypeId", "submissionStatusTypeId",
        "autosaveContent", "submissionAt", "feedbackDue", "closed", "plagiarized", "readyToBePublished",
        "publishingDenied", "published", "feedbackComplete", "processing", "processingAttempts",
        "createdAt", "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
      RETURNING *
    `,
      [
        student.org_id,
        assignment.id,
        student.id,
        config.type,
        config.closed
          ? SUBMISSION_STATUS_TYPE.COMPLETE
          : SUBMISSION_STATUS_TYPE.WORKING,
        autosaveContent,
        submissionDate,
        feedbackDueDate,
        config.closed,
        Math.random() > 0.95, // 5% chance of plagiarism
        Math.random() > 0.7, // 30% chance ready to be published
        Math.random() > 0.9, // 10% chance publishing denied
        Math.random() > 0.8, // 20% chance published
        Math.random() > 0.3, // 70% chance feedback complete
        false, // processing
        0, // processing attempts
        new Date(),
        new Date(),
      ],
    );

    const submission = result.rows[0];

    // Track latest submissions for assignment status
    if (config.isStudent) {
      latestSubmissionId = submission.id;
    } else {
      latestFeedbackId = submission.id;
    }
  }

  // Update assignment status with latest submissions
  const updateFields = [];
  const updateValues = [];
  let paramIndex = 1;

  if (latestSubmissionId) {
    updateFields.push(`"latestSubmissionId" = $${paramIndex++}`);
    updateValues.push(latestSubmissionId);
  }
  if (latestFeedbackId) {
    updateFields.push(`"latestFeedbackId" = $${paramIndex++}`);
    updateValues.push(latestFeedbackId);
  }

  if (updateFields.length > 0) {
    updateFields.push(`"updatedAt" = $${paramIndex++}`);
    updateValues.push(new Date());
    updateValues.push(assignmentStatus.id);

    await client.query(
      `
      UPDATE assignment_status 
      SET ${updateFields.join(', ')} 
      WHERE id = $${paramIndex}
    `,
      updateValues,
    );
  }
}

async function findAssignmentsWithoutStudents(client: Client) {
  console.log('🔍 Looking for assignments without students...');

  const result = await client.query(`
    SELECT a.*, c."className", ct."title" as "classTopicTitle", o."organizationName", c."organizationId"
    FROM assignment a
    LEFT JOIN assignment_status ast ON a.id = ast."assignmentId"
    LEFT JOIN class_topic ct ON a."classTopicId" = ct.id
    LEFT JOIN class c ON ct."classId" = c.id
    LEFT JOIN organization o ON c."organizationId" = o.id
    WHERE ast.id IS NULL
      AND a.draft = false
      AND a.active = true
    ORDER BY a."createdAt" DESC
  `);

  console.log(`Found ${result.rows.length} assignments without students`);
  return result.rows;
}

async function assignStudentsToExistingAssignments(client: Client) {
  console.log('🎯 Starting to assign students to assignments without students...');

  const entities = await loadDatabaseData(client);
  
  if (entities.students.length === 0) {
    console.error(
      '❌ No students found in database. Please ensure students exist before running this script.',
    );
    return;
  }

  const assignmentsWithoutStudents = await findAssignmentsWithoutStudents(client);
  
  if (assignmentsWithoutStudents.length === 0) {
    console.log('✅ All assignments already have students assigned!');
    return;
  }

  console.log(`📝 Assigning students to ${assignmentsWithoutStudents.length} assignments...`);

  let assignedCount = 0;

  for (const assignment of assignmentsWithoutStudents) {
    // Filter students by organization if available
    let availableStudents = entities.students;
    if (assignment.organizationName) {
      availableStudents = entities.students.filter(student => 
        student.org_id === assignment.organizationId
      );
    }

    if (availableStudents.length === 0) {
      console.log(`⚠️  No students found for assignment "${assignment.assignmentName}" in organization`);
      continue;
    }

    // Assign to multiple random students (3-8 students per assignment)
    const studentsPerAssignment = Math.min(
      Math.floor(Math.random() * 6) + 3,
      availableStudents.length
    );
    
    const selectedStudents = availableStudents
      .sort(() => 0.5 - Math.random())
      .slice(0, studentsPerAssignment);

    console.log(
      `  📌 Assigning ${selectedStudents.length} students to "${assignment.assignmentName}"`
    );

    for (const student of selectedStudents) {
      const assignmentStatus = await createAssignmentStatus(
        client,
        entities,
        assignment,
        student,
      );
      await createSubmissions(
        client,
        entities,
        assignment,
        assignmentStatus,
        student,
      );
    }

    assignedCount++;
    if (assignedCount % 5 === 0) {
      console.log(`✨ Processed ${assignedCount}/${assignmentsWithoutStudents.length} assignments...`);
    }
  }

  console.log('🎉 Student assignment completed successfully!');
  console.log(`✅ Assigned students to ${assignedCount} assignments`);
  console.log('📊 Assignment includes:');
  console.log('   • Random student selection per assignment');
  console.log('   • Various completion statuses for each student');
  console.log('   • Realistic submission timelines');
  console.log('   • Draft and feedback submissions where appropriate');
}

async function assignCoachesToClassesAndTopics(client: Client) {
  console.log('👨‍🏫 Starting to assign coaches to classes and topics without coaches...');

  const entities = await loadDatabaseData(client);
  
  // Get available coaches
  const coachesResult = await client.query(`
    SELECT u.id, u."firstName", u."lastName", u."fullUserName", o."organizationName", u."organizationId"
    FROM "user" u
    JOIN organization o ON u."organizationId" = o.id
    JOIN user_type ut ON u."userTypeId" = ut.id
    WHERE ut.id = 2  -- COACH user type
  `);
  
  const coaches = coachesResult.rows;
  
  if (coaches.length === 0) {
    console.error('❌ No coaches found in database. Please ensure coaches exist before running this script.');
    return;
  }

  console.log(`Found ${coaches.length} coaches available for assignment`);

  // Find classes without coaches
  const classesWithoutCoaches = await client.query(`
    SELECT c.id, c."className", c."organizationId", o."organizationName"
    FROM class c
    JOIN organization o ON c."organizationId" = o.id
    WHERE c."coachId" IS NULL AND c.active = true
  `);

  // Find class topics without coaches
  const topicsWithoutCoaches = await client.query(`
    SELECT ct.id, ct.title, ct."organizationId", o."organizationName", c."className"
    FROM class_topic ct
    JOIN organization o ON ct."organizationId" = o.id
    JOIN class c ON ct."classId" = c.id
    WHERE ct."coachId" IS NULL AND ct.active = true
  `);

  console.log(`Found ${classesWithoutCoaches.rows.length} classes and ${topicsWithoutCoaches.rows.length} class topics without coaches`);

  let assignedCount = 0;

  // Assign coaches to classes
  for (const classItem of classesWithoutCoaches.rows) {
    // Filter coaches by organization
    const availableCoaches = coaches.filter(coach => 
      coach.organizationId === classItem.organizationId
    );

    if (availableCoaches.length === 0) {
      console.log(`⚠️  No coaches found for class "${classItem.className}" in organization`);
      continue;
    }

    const selectedCoach = getRandomElement(availableCoaches);

    await client.query(
      'UPDATE class SET "coachId" = $1, "updatedAt" = $2 WHERE id = $3',
      [selectedCoach.id, new Date(), classItem.id]
    );

    console.log(`  📚 Assigned coach "${selectedCoach.fullUserName}" to class "${classItem.className}"`);
    assignedCount++;
  }

  // Assign coaches to class topics
  for (const topicItem of topicsWithoutCoaches.rows) {
    // Filter coaches by organization
    const availableCoaches = coaches.filter(coach => 
      coach.organizationId === topicItem.organizationId
    );

    if (availableCoaches.length === 0) {
      console.log(`⚠️  No coaches found for topic "${topicItem.title}" in organization`);
      continue;
    }

    const selectedCoach = getRandomElement(availableCoaches);

    await client.query(
      'UPDATE class_topic SET "coachId" = $1, "updatedAt" = $2 WHERE id = $3',
      [selectedCoach.id, new Date(), topicItem.id]
    );

    console.log(`  📖 Assigned coach "${selectedCoach.fullUserName}" to topic "${topicItem.title}" in class "${topicItem.className}"`);
    assignedCount++;
  }

  console.log('🎉 Coach assignment completed successfully!');
  console.log(`✅ Assigned coaches to ${assignedCount} classes and topics`);
  console.log('📊 This should resolve coach view permissions for assignments');
}

async function generateSampleData(): Promise<void> {
  const client = new Client(dbConfig);

  try {
    console.log('🚀 Starting sample assignment generation...');

    await client.connect();
    console.log('✅ Database connection established');

    const entities = await loadDatabaseData(client);

    if (entities.students.length === 0) {
      console.error(
        '❌ No students found in database. Please ensure students exist before running this script.',
      );
      return;
    }

    if (entities.classTopics.length === 0) {
      console.error(
        '❌ No class topics found in database. Please ensure class topics exist before running this script.',
      );
      return;
    }

    const assignmentsToCreate = 60; // Total assignments

    console.log(
      `📝 Creating ${assignmentsToCreate} assignments for ${entities.students.length} students...`,
    );

    let createdCount = 0;

    for (let i = 0; i < assignmentsToCreate; i++) {
      const template = getRandomElement(assignmentTemplates);
      const assignment = await createAssignment(client, entities, template);

      // Assign to multiple random students (3-8 students per assignment)
      const studentsPerAssignment = Math.floor(Math.random() * 6) + 3;
      const selectedStudents = entities.students
        .sort(() => 0.5 - Math.random())
        .slice(0, studentsPerAssignment);

      for (const student of selectedStudents) {
        const assignmentStatus = await createAssignmentStatus(
          client,
          entities,
          assignment,
          student,
        );
        await createSubmissions(
          client,
          entities,
          assignment,
          assignmentStatus,
          student,
        );
      }

      createdCount++;
      if (createdCount % 10 === 0) {
        console.log(
          `✨ Created ${createdCount}/${assignmentsToCreate} assignments...`,
        );
      }
    }

    console.log('🎉 Sample data generation completed successfully!');
    console.log(
      `✅ Created ${createdCount} assignments with various statuses and submissions`,
    );
    console.log('📊 Data includes:');
    console.log('   • Mixed assignment types (Essays & Worksheets)');
    console.log('   • Various completion statuses (Not Started → Published)');
    console.log('   • Realistic submission timelines');
    console.log('   • Draft and feedback submissions');
    console.log('   • Random publication and plagiarism flags');
    console.log('   • Multiple students per assignment');
  } catch (error) {
    console.error('❌ Error generating sample data:', error);
    throw error;
  } finally {
    await client.end();
    console.log('🔌 Database connection closed');
  }
}

// Main execution function
async function main() {
  const client = new Client(dbConfig);

  try {
    await client.connect();
    console.log('✅ Database connection established');

    if (mode === 'assign-students') {
      await assignStudentsToExistingAssignments(client);
    } else if (mode === 'assign-coaches') {
      await assignCoachesToClassesAndTopics(client);
    } else if (mode === 'fix-assignments') {
      await assignStudentsToExistingAssignments(client);
      await assignCoachesToClassesAndTopics(client);
    } else if (mode === 'generate') {
      // Close the client first since generateSampleData creates its own connection
      await client.end();
      await generateSampleData();
      return; // Exit early since generateSampleData handles its own connection
    } else {
      console.error('❌ Invalid mode. Use "generate", "assign-students", "assign-coaches", or "fix-assignments"');
      console.error('Usage:');
      console.error('  npm run script:generate-assignments generate          # Generate new assignments');
      console.error('  npm run script:generate-assignments assign-students  # Assign students to existing assignments');
      console.error('  npm run script:generate-assignments assign-coaches   # Assign coaches to classes and topics');
      console.error('  npm run script:generate-assignments fix-assignments  # Fix both student and coach assignments');
      process.exit(1);
    }
  } catch (error) {
    console.error(`❌ Error in ${mode} mode:`, error);
    throw error;
  } finally {
    if (mode !== 'generate') {
      await client.end();
      console.log('🔌 Database connection closed');
    }
  }
}

// Run the script
if (require.main === module) {
  console.log(`🚀 Running script in "${mode}" mode...`);
  
  main()
    .then(() => {
      console.log('✅ Script completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Script failed:', error);
      process.exit(1);
    });
}

export { generateSampleData };
