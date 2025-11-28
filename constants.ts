import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: 'digital-literacy',
    title: 'Digital Literacy',
    icon: '💻',
    modules: [
      {
        id: 'dl-m1',
        title: 'Module 1: Introduction to Digital Literacy',
        topics: ['Meaning & Importance', 'Digital Citizen', 'Digital Footprint Basics']
      },
      {
        id: 'dl-m2',
        title: 'Module 2: Computer Systems',
        topics: ['Hardware Components', 'Software Types', 'Storage Devices', 'Peripherals']
      },
      {
        id: 'dl-m3',
        title: 'Module 3: Operating Systems',
        topics: ['Windows, macOS, Linux', 'Mobile OS', 'File Management']
      },
      {
        id: 'dl-m4',
        title: 'Module 4: Internet & Networking',
        topics: ['What is the Internet?', 'Browsers & Email', 'Cloud Computing', 'Cybersecurity Basics']
      },
      {
        id: 'dl-m5',
        title: 'Module 5: Productivity Tools',
        topics: ['Word Processing', 'Spreadsheets', 'Presentation Tools', 'Database Basics', 'Collaboration Tools']
      },
      {
        id: 'dl-m6',
        title: 'Module 6: Digital Communication',
        topics: ['Social Media Literacy', 'Online Etiquette', 'Digital Collaboration', 'Online Safety & Privacy']
      },
      {
        id: 'dl-m7',
        title: 'Module 7: Digital Creativity',
        topics: ['Graphic Design Basics', 'Video & Audio Tools', 'Coding as Creativity']
      }
    ]
  },
  {
    id: 'computer-studies',
    title: 'Computer Studies',
    icon: '🖥️',
    modules: [
      {
        id: 'cs-u1',
        title: 'Unit 1: Intro to Computers',
        topics: ['Definition & Evolution', 'Generations of Computers', 'Types of Computers']
      },
      {
        id: 'cs-u2',
        title: 'Unit 2: Hardware',
        topics: ['CPU Architecture', 'Memory (RAM/ROM)', 'Storage Technology', 'Motherboards & Buses', 'Input/Output Devices']
      },
      {
        id: 'cs-u3',
        title: 'Unit 3: Software',
        topics: ['System Software', 'Application Software', 'Programming Languages Utility']
      },
      {
        id: 'cs-u4',
        title: 'Unit 4: Data Representation',
        topics: ['Number Systems (Binary/Hex)', 'Data Storage Units', 'Character Encoding']
      },
      {
        id: 'cs-u5',
        title: 'Unit 5: Networks',
        topics: ['LAN vs WAN', 'Network Devices', 'Protocols (TCP/IP)', 'Network Security']
      },
      {
        id: 'cs-u6',
        title: 'Unit 6: Databases',
        topics: ['Database Models', 'SQL Basics', 'Data Management Principles']
      },
      {
        id: 'cs-u7',
        title: 'Unit 7: Programming & Algorithms',
        topics: ['Problem Solving Strategies', 'Flowcharts & Pseudocode', 'Intro to Programming Concepts']
      },
      {
        id: 'cs-u8',
        title: 'Unit 8: Emerging Tech',
        topics: ['Artificial Intelligence & ML', 'Blockchain Technology', 'Internet of Things (IoT)', 'Robotics']
      }
    ]
  },
  {
    id: 'intro-coding',
    title: 'Introduction to Coding',
    icon: '⌨️',
    modules: [
      {
        id: 'ic-m1',
        title: 'Module 1: Programming Basics',
        topics: ['What is Programming?', 'Compiled vs Interpreted', 'How Code Runs']
      },
      {
        id: 'ic-m2',
        title: 'Module 2: Coding Fundamentals',
        topics: ['Variables & Constants', 'Data Types', 'Operators', 'Input/Output', 'Comments']
      },
      {
        id: 'ic-m3',
        title: 'Module 3: Control Structures',
        topics: ['If/Else Statements', 'Switch Case', 'For & While Loops']
      },
      {
        id: 'ic-m4',
        title: 'Module 4: Data Structures',
        topics: ['Arrays', 'Lists', 'Strings', 'Maps/Dictionaries', 'Objects']
      },
      {
        id: 'ic-m5',
        title: 'Module 5: Functions',
        topics: ['Defining Functions', 'Parameters & Arguments', 'Return Values', 'Scope (Local vs Global)']
      },
      {
        id: 'ic-m6',
        title: 'Module 6: OOP (Beginner)',
        topics: ['Classes & Objects', 'Inheritance', 'Encapsulation', 'Polymorphism']
      },
      {
        id: 'ic-m7',
        title: 'Module 7: Working With Code',
        topics: ['Debugging Techniques', 'Git & Version Control', 'Clean Code Principles']
      }
    ]
  },
  {
    id: 'ai-literacy',
    title: 'AI Literacy',
    icon: '🤖',
    modules: [
      {
        id: 'al-u1',
        title: 'Unit 1: Intro to AI',
        topics: ['What is AI?', 'History of AI', 'Narrow vs General AI']
      },
      {
        id: 'al-u2',
        title: 'Unit 2: Foundations',
        topics: ['Machine Learning', 'Deep Learning', 'Data Science', 'Neural Networks']
      },
      {
        id: 'al-u3',
        title: 'Unit 3: Everyday Applications',
        topics: ['Search Engines & Recommendations', 'Computer Vision', 'Natural Language Processing', 'Robotics']
      },
      {
        id: 'al-u4',
        title: 'Unit 4: AI Tools',
        topics: ['Chatbots & Virtual Assistants', 'Generative AI (Image/Text)', 'Automation Tools']
      },
      {
        id: 'al-u5',
        title: 'Unit 5: Ethics',
        topics: ['Algorithmic Bias', 'Privacy Concerns', 'Responsible AI Use']
      },
      {
        id: 'al-u6',
        title: 'Unit 6: Careers',
        topics: ['AI Engineer', 'Data Scientist', 'AI Researcher', 'AI Product Manager']
      }
    ]
  }
];
