import "./Testimonials.css";
import { motion } from "framer-motion";
import {
  Star,
  Quote,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const testimonials = [
  {
    name: "Aarav Patel",
    role: "Diploma IT Student",
    initials: "AP",
    review:
      "EduNova AI makes difficult technical concepts much easier to understand. The simple explanations and study planning are really useful.",
  },
  {
    name: "Riya Shah",
    role: "Computer Engineering Student",
    initials: "RS",
    review:
      "I love the idea of having one platform for exam preparation, study planning and placement preparation. It saves a lot of time.",
  },
  {
    name: "Karan Mehta",
    role: "B.Tech Student",
    initials: "KM",
    review:
      "The AI assistant feels like a personal study partner. It can help students whenever they get stuck while studying.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">

      <div className="testimonials-container">

        {/* HEADER */}

        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="testimonials-badge">
            <Sparkles size={15} />
            <span>Student Experiences</span>
          </div>

          <h2>
            Built for Students,
            <span> Loved by Learners</span>
          </h2>

          <p>
            See how an intelligent learning companion can make
            studying more organized, personalized and effective.
          </p>

        </motion.div>


        {/* CARDS */}

        <div className="testimonials-grid">

          {testimonials.map((testimonial, index) => (

            <motion.div
              className="testimonial-card"
              key={testimonial.name}
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -7,
              }}
            >

              {/* QUOTE */}

              <div className="quote-icon">
                <Quote size={20} />
              </div>


              {/* STARS */}

              <div className="testimonial-stars">

                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={15}
                    fill="currentColor"
                  />
                ))}

              </div>


              {/* REVIEW */}

              <p className="testimonial-review">
                "{testimonial.review}"
              </p>


              {/* USER */}

              <div className="testimonial-user">

                <div className="testimonial-avatar">
                  {testimonial.initials}
                </div>

                <div>
                  <h4>{testimonial.name}</h4>

                  <span>
                    <GraduationCap size={13} />
                    {testimonial.role}
                  </span>
                </div>

              </div>

            </motion.div>

          ))}

        </div>


        {/* BOTTOM TRUST */}

        <motion.div
          className="testimonial-trust"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="trust-stars">
            <Star size={17} fill="currentColor" />
            <Star size={17} fill="currentColor" />
            <Star size={17} fill="currentColor" />
            <Star size={17} fill="currentColor" />
            <Star size={17} fill="currentColor" />
          </div>

          <span>
            Designed around the real needs of modern students
          </span>

        </motion.div>

      </div>

    </section>
  );
}

export default Testimonials;