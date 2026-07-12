import "./Testimonials.css";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

function Testimonials() {

  const students = [

    {
      name: "Khushi Maurya",
      course: "Diploma IT",
      review:
        "EduNova AI made exam preparation much easier. The AI explanations are simple and very useful.",
      image: "https://i.pravatar.cc/150?img=32"
    },

    {
      name: "Riya Sharma",
      course: "Computer Engineering",
      review:
        "The Study Planner keeps me organized every day. I love the clean interface.",
      image: "https://i.pravatar.cc/150?img=47"
    },

    {
      name: "Aman Patel",
      course: "Information Technology",
      review:
        "Placement preparation and AI quizzes helped me improve my confidence.",
      image: "https://i.pravatar.cc/150?img=12"
    }

  ];

  return (

    <section className="testimonials">

      <motion.h2

        initial={{opacity:0,y:40}}

        whileInView={{opacity:1,y:0}}

        transition={{duration:.8}}

      >

        What Students Say

      </motion.h2>

      <motion.p

        className="subtitle"

        initial={{opacity:0}}

        whileInView={{opacity:1}}

      >

        Thousands of students trust EduNova AI.

      </motion.p>

      <div className="testimonial-grid">

        {students.map((student,index)=>(

          <motion.div

            key={index}

            className="testimonial-card"

            initial={{opacity:0,y:60}}

            whileInView={{opacity:1,y:0}}

            transition={{delay:index*.2}}

            whileHover={{
              scale:1.05,
              y:-12
            }}

          >

            <img
              src={student.image}
              alt={student.name}
            />

            <h3>{student.name}</h3>

            <h4>{student.course}</h4>

            <p>

              "{student.review}"

            </p>

            <div className="stars">

              <FaStar/>
              <FaStar/>
              <FaStar/>
              <FaStar/>
              <FaStar/>

            </div>

          </motion.div>

        ))}

      </div>

    </section>

  );

}

export default Testimonials;