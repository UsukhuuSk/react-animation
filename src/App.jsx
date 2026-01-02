import "./App.css";
import { motion } from "motion/react";

function App() {
  return (
    <>
      {/* <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        <h1>Hello</h1>
      </motion.div> */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.9, y: 1 }}
        transition={{ ease: "easeInOut" }}
      >
        Get Started
      </motion.button>
    </>
  );
}

export default App;
