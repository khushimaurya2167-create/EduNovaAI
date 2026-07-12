import "./HowItWorks.css";
import { motion } from "framer-motion";
import { FaUserGraduate, FaRobot, FaBookOpen, FaChartLine } from "react-icons/fa";

function HowItWorks() {

  const steps = [

    {
      icon: <FaUserGraduate />,
      title: "Create Account",
      text: "Register and personalize your learning experience."
    },

    {
      icon: <FaRobot />,
      title: "Ask EduNova AI",
      text: "Chat with AI and instantly solve doubts."
    },

    {
      icon: <FaBookOpen />,
      title: "Study Smart",
      text: "Receive notes, quizzes and personalized plans."
    },

    {
      icon: <FaChartLine />,
      title: "Track Progress",
      text: "Analyze improvement using AI dashboards."
    }

  ];

  return (

    <section className="works">

      <motion.h2

        initial={{opacity:0,y:40}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:.8}}
        viewport={{once:true}}

      >
        How EduNova AI Works
      </motion.h2>

      <motion.p

        className="subtitle"

        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{delay:.3}}

      >

        Learning becomes smarter in just four simple steps.

      </motion.p>

      <div className="timeline">

        {steps.map((step,index)=>(

          <motion.div

            className="step"

            key={index}

            initial={{opacity:0,y:60}}

            whileInView={{opacity:1,y:0}}

            transition={{delay:index*.2}}

            viewport={{once:true}}

            whileHover={{
              y:-10,
              scale:1.04
            }}

          >

            <div className="circle">

              {step.icon}

            </div>

            <h3>{step.title}</h3>

            <p>{step.text}</p>

          </motion.div>

        ))}

      </div>

    </section>

  );

}

export default HowItWorks;