import { motion } from "framer-motion";
import { Star, Quote, Sparkles } from "lucide-react";
import "./Testimonials.css";

const testimonials = [
{
name: "Aarav Patel",
role: "IT Student",
initials: "AP",
rating: 5,
text: "EduNova AI made my exam preparation much easier. The AI explains difficult concepts in a very simple way.",
},
{
name: "Ananya Shah",
role: "Computer Science Student",
initials: "AS",
rating: 5,
text: "The Study Planner is my favorite feature. It helps me organize my daily study tasks and keeps me motivated.",
},
{
name: "Rohan Mehta",
role: "Diploma Student",
initials: "RM",
rating: 5,
text: "I can upload my notes and quickly understand the important topics. It feels like having a personal study assistant.",
},
];

function Testimonials() {
return ( <section className="testimonials-section"> <div className="testimonials-container">

```
    {/* Header */}
    <motion.div
      className="testimonials-header"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="testimonial-badge">
        <Sparkles size={15} />
        <span>Student Experiences</span>
      </div>

      <h2>
        Loved by Students.
        <span> Built for Success.</span>
      </h2>

      <p>
        See how EduNova AI helps students learn better, stay organized,
        and prepare confidently.
      </p>
    </motion.div>

    {/* Cards */}
    <div className="testimonials-grid">
      {testimonials.map((testimonial, index) => (
        <motion.div
          className="testimonial-card"
          key={testimonial.name}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: index * 0.12,
          }}
        >
          <div className="quote-icon">
            <Quote size={22} />
          </div>

          <div className="testimonial-stars">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </div>

          <p className="testimonial-text">
            "{testimonial.text}"
          </p>

          <div className="testimonial-user">
            <div className="testimonial-avatar">
              {testimonial.initials}
            </div>

            <div>
              <h4>{testimonial.name}</h4>
              <span>{testimonial.role}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Bottom Stats */}
    <motion.div
      className="testimonial-bottom"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="testimonial-stat">
        <strong>10K+</strong>
        <span>Happy Students</span>
      </div>

      <div className="testimonial-divider"></div>

      <div className="testimonial-stat">
        <strong>4.9/5</strong>
        <span>Student Rating</span>
      </div>

      <div className="testimonial-divider"></div>

      <div className="testimonial-stat">
        <strong>95%</strong>
        <span>Success Rate</span>
      </div>
    </motion.div>

  </div>
</section>
);
}

export default Testimonials;
