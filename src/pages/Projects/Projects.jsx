import { motion } from "framer-motion";
import PropTypes from "prop-types";
import researchhelper from "./researchhelper.png";
import customerSupportLlm from "./customer_support_llm.png";
import productAttributeExtraction from "./product_attribute_extraction.png";
import crowdCounting from "./crowd_counting.png";

const projects = [
  {
    title: "ResearchHelper - RAG Application for Research Papers",
    description:
      "A full-stack Retrieval-Augmented Generation (RAG) application that lets you upload research papers, technical documents, and PDFs, then ask questions and get accurate, cited answers powered by LLMs.",
    src: researchhelper,
    liveLink: "https://github.com/devendrajadhav2470/ai-research-assistant",
    color: "#5196fd",
    githubLink: "https://github.com/devendrajadhav2470/ai-research-assistant",
  },
  {
    title: "Customer Support LLM — QLoRA Fine-Tuning of Gemma 3 4B",
    description:
      "Fine-tunes Gemma 3 4B-IT for customer support conversations using QLoRA on the Bitext dataset. Achieves +124% ROUGE-L improvement over the base model, with a Gradio demo and Hugging Face adapter deployment.",
    src: customerSupportLlm,
    liveLink: "https://huggingface.co/devendrajadhav34/gemma3-bitext-support-lora",
    color: "#a855f7",
    githubLink: "https://github.com/devendrajadhav2470/customer_support_llm",
  },
  {
    title: "Product Attribute Extraction from Images (VLM)",
    description:
      "Multimodal pipeline that extracts structured product attributes (value + unit) from e-commerce catalog images. Compares OCR baseline, zero-shot Qwen2-VL, and fine-tuned LoRA — reaching 59% exact-match accuracy.",
    src: productAttributeExtraction,
    liveLink: "https://github.com/devendrajadhav2470/product_attribute_extraction_from_images",
    color: "#10b981",
    githubLink: "https://github.com/devendrajadhav2470/product_attribute_extraction_from_images",
  },
  {
    title: "Crowd Counting Pipeline — CSRNet with Density Maps",
    description:
      "Production-grade PyTorch pipeline for crowd counting using CSRNet density map regression. Includes training/eval scripts, W&B tracking, Gradio demo, Docker support, ONNX export, and CI/CD.",
    src: crowdCounting,
    liveLink: "https://github.com/devendrajadhav2470/crowd-counting-pipeline",
    color: "#f59e0b",
    githubLink: "https://github.com/devendrajadhav2470/crowd-counting-pipeline",
  },
];

export default function Projects() {
  return (
    <main className="bg-slate-950 min-h-screen text-white">
      <section className="w-full py-20 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
              Projects
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              {projects.length} projects spanning LLMs, computer vision, and
              full-stack applications.
            </p>
          </motion.div>

          <div className="flex flex-col gap-10 md:gap-14">
            {projects.map((project, i) => (
              <Card
                key={`p_${i}`}
                i={i}
                url={project.src}
                title={project.title}
                color={project.color}
                description={project.description}
                githubLink={project.githubLink}
                liveLink={project.liveLink}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Card({ i, title, description, url, color, githubLink, liveLink }) {
  const isReversed = i % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: 0.05 }}
      whileHover={{ y: -6 }}
      className="w-full"
    >
      <div
        className={`w-full flex flex-col ${
          isReversed ? "md:flex-row-reverse" : "md:flex-row"
        } bg-zinc-900 rounded-2xl overflow-hidden shadow-xl border border-zinc-800/60`}
      >
        <div className="w-full md:w-[55%] h-[220px] sm:h-[280px] md:h-[360px] relative overflow-hidden">
          <motion.img
            src={url}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
          <motion.div
            className="absolute inset-0"
            style={{ backgroundColor: color, mixBlendMode: "overlay" }}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 0.25 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-black/50 backdrop-blur-md text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium">
            Project {i + 1} of {projects.length}
          </div>
        </div>

        <div className="w-full md:w-[45%] p-6 md:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div
                className="w-2 h-2 md:w-3 md:h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <div className="h-[1px] w-12 md:w-20 bg-gray-600" />
            </div>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2 md:mb-4">
              {title}
            </h2>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-md">
              {description}
            </p>
          </div>

          <div className="mt-6 md:mt-auto pt-4">
            <div className="w-full h-[1px] bg-gray-800 mb-4 md:mb-6" />
            <div className="flex items-center gap-4">
              <motion.a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400 }}
                aria-label="View on GitHub"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:scale-110"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </motion.a>

              <motion.a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span
                  className="text-xs md:text-sm font-medium"
                  style={{ color }}
                >
                  Live
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

Card.propTypes = {
  i: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  githubLink: PropTypes.string.isRequired,
  liveLink: PropTypes.string.isRequired,
};
