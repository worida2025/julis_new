import Card from './components/Card';
import { FaFileAlt, FaEnvelope, FaLightbulb } from 'react-icons/fa';

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">Welcome back, Alex!</h1>
      <p className="text-gray-400 mb-10">Ready to create your next career masterpiece?</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card
          icon={<FaFileAlt className="text-blue-500" size={24} />}
          title="Create Resume"
          description="Build a professional, ATS-friendly resume in minutes."
          buttonText="Get Started"
        />
        <Card
          icon={<FaEnvelope className="text-blue-500" size={24} />}
          title="Create Cover Letter"
          description="Generate compelling cover letters tailored to any job."
          buttonText="Generate Now"
        />
        <Card
          icon={<FaLightbulb className="text-blue-500" size={24} />}
          title="Interview Prep"
          description="Get AI-generated questions to practice for your interview."
          buttonText="Start Practicing"
        />
      </div>
    </div>
  );
}