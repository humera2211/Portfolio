import { motion } from "framer-motion"

const About=()=>{

    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.2 }}
        id="about"
        className="py-20 bg-dark-200"
      >
        <div className="container mx-0 px-6 my-20">
          {/* Heading  */}
          <h2 className="text-3xl font-bold text-center mb-4">
            About <span className="text-purple">Me</span>
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-8">
            Get to know more about my background and passion
          </p>

          <div>
            <p className="text-justify ">
              Hi, I'm Humera Khan, a final-year MCA student at NIT Jamshedpur
              with a strong passion for software development and
              problem-solving. I enjoy building scalable, user-friendly web
              applications and continuously exploring new technologies to create
              impactful solutions. My primary expertise lies in the MERN stack
              (MongoDB, Express.js, React, and Node.js), and I have experience
              integrating AI-powered features into web applications. I enjoy
              working on full-stack projects that combine clean user interfaces
              with efficient backend architectures. Alongside development, I
              actively practice Data Structures & Algorithms, strengthen my
              understanding of System Design, and continuously improve my
              problem-solving skills to prepare for software engineering roles.
              I believe in writing clean, maintainable code and enjoy learning
              by building real-world projects. I'm always eager to take on new
              challenges, collaborate with others, and grow as a developer while
              creating technology that makes a meaningful impact.
            </p>
          </div>
        </div>
      </motion.div>
    );
}

export default About