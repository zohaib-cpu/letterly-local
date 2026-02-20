import { addDays } from 'date-fns'

// Test data generator for assignment forms (localhost only)
export const generateTestAssignmentData = () => {
  const titles = [
    'Why Do Cats Always Land on Their Feet? A Scientific Investigation',
    'The Secret Life of Rubber Ducks: An Anthropological Study',
    'How to Train Your Dragon (Fruit): Advanced Horticulture',
    'The Philosophy of Pizza: A Cheesy Analysis',
    'Ninja Turtles vs. Real Turtles: A Comparative Study',
    "The Art of Procrastination: I'll Write This Later",
    'Superhero Physics: Can Superman Really Fly?',
    'The Economics of Cookie Monsters: A Sweet Analysis',
    'Zombie Apocalypse Survival Guide: Academic Edition',
    'The Psychology of Why We Talk to Our Plants',
    'Advanced Couch Potato Studies: The Science of Binge-Watching',
    "Time Travel for Beginners: Yesterday's Tomorrow Today"
  ]

  const descriptions = [
    'Students will examine key themes and character arcs while developing critical analysis skills.',
    'This assignment focuses on understanding complex systems and their interconnections.',
    'Apply theoretical concepts to real-world scenarios through hands-on problem solving.',
    'Develop research skills while exploring historical contexts and perspectives.',
    'Build foundational understanding through guided practice and exploration.',
    'Express creativity while demonstrating mastery of core concepts and techniques.',
    'Analyze data sets to draw meaningful conclusions and present findings clearly.',
    'Investigate current trends and their implications for future developments.',
    'Connect theoretical knowledge with practical applications in everyday life.',
    'Develop critical thinking skills through comparative analysis and evaluation.',
    'Examine cause-and-effect relationships in complex global systems.',
    'Use evidence-based reasoning to support arguments and conclusions.'
  ]

  const instructions = [
    '<p>Begin by reading the assigned materials carefully, taking notes on key themes and concepts.</p><p>Next, develop a thesis statement that clearly articulates your main argument or analysis.</p><p>Support your thesis with specific examples and evidence from the text, ensuring proper citations.</p><p>Conclude with a reflection on the broader implications of your findings.</p>',
    '<p>Start by gathering relevant data from credible sources and organizing your research materials.</p><p>Create visual representations of your data using appropriate charts and graphs.</p><p>Analyze patterns and trends, explaining their significance in the context of the topic.</p><p>Present your conclusions with clear reasoning and suggest areas for further investigation.</p>',
    '<p>Review the theoretical framework and identify key variables in the problem.</p><p>Apply mathematical concepts to model the scenario, showing all work clearly.</p><p>Test your model with different parameters and analyze the results.</p><p>Discuss the limitations of your approach and suggest improvements.</p>',
    '<p>Examine multiple perspectives on the topic using diverse primary and secondary sources.</p><p>Develop a clear argument supported by historical evidence and scholarly analysis.</p><p>Consider the historical context and its influence on events and interpretations.</p><p>Present your findings in a well-structured format with proper academic citations.</p>'
  ]

  const randomTitle = titles[Math.floor(Math.random() * titles.length)]
  const randomDescription = descriptions[Math.floor(Math.random() * descriptions.length)]
  const randomInstructions = instructions[Math.floor(Math.random() * instructions.length)]

  // Generate realistic dates and times
  const now = new Date()
  const dueDate = addDays(now, Math.floor(Math.random() * 14) + 3) // 3-17 days from now

  // Generate a time string in "HH:MM" format for the time picker
  const hour = Math.floor(Math.random() * 8) + 9 // 9 AM to 5 PM
  const minute = Math.random() > 0.5 ? 0 : 30 // Either :00 or :30
  const dueTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`

  // Generate assignment classification options
  const assignmentClassifications = [
    { label: 'Essay', value: 1 },
    { label: 'Research Paper', value: 2 },
    { label: 'Creative Writing', value: 3 },
    { label: 'Lab Report', value: 4 },
    { label: 'Case Study', value: 5 },
    { label: 'Presentation', value: 6 },
    { label: 'Problem Set', value: 7 },
    { label: 'Project', value: 8 }
  ]

  // Generate difficulty level options
  const difficultyLevels = [
    { label: 'Beginner', value: 1 },
    { label: 'Intermediate', value: 2 },
    { label: 'Advanced', value: 3 },
    { label: 'Expert', value: 4 }
  ]

  const randomClassification =
    assignmentClassifications[Math.floor(Math.random() * assignmentClassifications.length)]
  const randomDifficulty = difficultyLevels[Math.floor(Math.random() * difficultyLevels.length)]

  return {
    title: randomTitle,
    description: randomDescription,
    instructions: randomInstructions,
    dueDate: dueDate,
    dueTime: dueTime,
    order: Math.floor(Math.random() * 10) + 1,
    turnAroundTime: Math.floor(Math.random() * 5) + 1, // 1-5 days
    totalRounds: { label: '3 Rounds', value: 3 }, // Common default
    publishingAllowed: Math.random() > 0.5,
    assignmentActive: true,
    // Use the full option objects for the select fields
    assignmentClassification: randomClassification,
    difficultyLevel: randomDifficulty
  }
}

// Check if we should enable test helpers (no longer restricted to localhost)
export const isTestEnvironment = () => {
  if (typeof window === 'undefined') return false
  return process.env.NODE_ENV === 'development'
}
