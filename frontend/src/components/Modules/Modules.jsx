import "./Modules.css";
import { motion } from "framer-motion";
import {
  FaRobot,
  FaBookOpen,
  FaClipboardList,
  FaChartLine,
  FaGraduationCap,
  FaBrain
} from "react-icons/fa";

function Modules() {

  const modules = [

    {
      icon:<FaRobot/>,
      title:"AI Chatbot",
      text:"Ask any academic question and receive instant AI explanations."
    },

    {
      icon:<FaBookOpen/>,
      title:"Smart Notes",
      text:"Generate summarized notes from any study material."
    },

    {
      icon:<FaClipboardList/>,
      title:"Exam Preparation",
      text:"Practice MCQs, quizzes and important questions."
    },

    {
      icon:<FaChartLine/>,
      title:"Progress Tracking",
      text:"Monitor your performance with detailed analytics."
    },

    {
      icon:<FaGraduationCap/>,
      title:"Placement Training",
      text:"Interview preparation and aptitude practice."
    },

    {
      icon:<FaBrain/>,
      title:"AI Study Planner",
      text:"Generate personalized study schedules automatically."
    }

  ];

  return (

    <section className="modules">

      <motion.h2

      initial={{opacity:0,y:40}}

      whileInView={{opacity:1,y:0}}

      transition={{duration:.8}}

      >

      AI Modules

      </motion.h2>

      <p className="module-subtitle">

      Everything a student needs in one intelligent platform.

      </p>

      <div className="module-grid">

      {

      modules.map((item,index)=>(

      <motion.div

      className="module-card"

      key={index}

      initial={{opacity:0,y:50}}

      whileInView={{opacity:1,y:0}}

      transition={{delay:index*.1}}

      whileHover={{
      y:-15,
      scale:1.05
      }}

      >

      <div className="module-icon">

      {item.icon}

      </div>

      <h3>{item.title}</h3>

      <p>{item.text}</p>

      </motion.div>

      ))

      }

      </div>

    </section>

  );

}

export default Modules;