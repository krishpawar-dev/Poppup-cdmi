import './App.css'
import Header from './components/Header'


const courseData = [
  {
    heading: "DEVELOPMENT COURSES",
    courses: [
      "Master In Flutter Development",
      "Master In Android Development",
      "Master In Game Development",
      "Master In Full Stack Development",
      "Master In Web Development",
      "Master In React Native",
      "Master In Data Science",
      "Master In ASP.net Development",
      "Master In Data Analytics",
      "Master In Software Testing"
    ]
  },
  {
    heading: "DESIGN COURSES",
    courses: [
      "Master In Web Design",
      "Master In UI/UX Design",
      "Master In 2D/3D Animation",
      "Master In 2D Animation",
      "Master In 3D Animation",
      "Master In VFX",
      "Advance Graphics Design",
      "Video Editing",
      "2D/3D Game Design",
      "Maya Pro | 3Ds Max Pro",
      "Blender 3D Design"
    ]
  },
  {
    heading: "PROGRAMMING IT",
    courses: [
      "C Programming",
      "Node JS",
      "C++ Programming",
      "Java Programming",
      "IOS",
      "Advance PHP",
      "Laravel",
      "Wordpress",
      "CodeIgniter"
    ]
  },
  {
    heading: "TRENDY COURSES",
    courses: [
      "Angular JS",
      "React JS",
      "Ethical Hacking",
      "Unity 3D",
      "Python",
      "React Native",
      "Desktop App Development",
      "Java Spring Boot",
      "Cyber Security"
    ]
  },
  {
    heading: "CIVIL-MECH. ENGINEERING",
    courses: [
      "AutoCAD Civil",
      "3Ds Max",
      "Google SketchUp",
      "Lumion",
      "Revit Architecture",
      "Interior & Exterior Design",
      "AutoCAD Mechanical",
      "SolidWorks",
      "Creo Parametrics 2.0"
    ]
  },
  {
    heading: "BUSINESS DEVELOPMENT",
    courses: [
      "Master in Business Management",
      "Digital Marketing",
      "Personality Development",
      "Entrepreneurship Development",
      "Corporate English",
      "Social Media Marketing",
      "Business Marketing",
      "Business Administration"
    ]
  },
  {
    heading: "SHORT TERM COURSES",
    courses: [
      "Adobe Illustrator",
      "Master in E-Commerce",
      "Adobe XD",
      "Tally Accounting",
      "CCC- Basic Computer Course",
      "Photoshop",
      "CorelDraw"
    ]
  },
  {
    heading: "TEXTILE DESIGNING",
    courses: [
      "Digital Print",
      "Hotfix Design"
    ]
  }
]

const activitiesData = [
  {
    heading: "Gallery",
    courses: [
      "Student Work",
      "Events Gallery",
      "Campus Life"
    ]
  },
  {
    heading: "Events",
    courses: [
      "Upcoming Events",
      "Past Events",
      "Workshops"
    ]
  }
]

const knowUsData = [
  {
    heading: "About Us",
    courses: [
      "Our Team",
      "Our Partners",
      "Our Facilities",
      "Our Achievements"
    ]
  },

  {
    heading: "Success Stories",
    courses: [
      "Student Testimonials",
      "Alumni Success Stories"
    ]
  },
  {
    heading: "Placement Partners",
    courses: [
      "Our Placement Partners",
      "Placement Process",
      "Placement Statistics"
    ]
  }
]

const studentZoneData = [
  {
    heading: "Student Login",
    courses: [
      "Login",
      "Register"
    ]
  },
  {
    heading: "Showcase",
    courses: [
      "Student Projects",
      "Student Achievements"
    ]
  }
]

function App() {
  return (
    <div>
      <Header courseData={courseData} activitiesData={activitiesData} knowUsData={knowUsData} studentZoneData={studentZoneData} />
    </div>
  )
}

export default App