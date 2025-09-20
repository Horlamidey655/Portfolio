import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    content: "horlamidey655@gmail.com",
    href: "mailto:horlamidey655@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "09064106210",
    href: "tel:+2349064106210",
  },
  {
    icon: MapPin,
    title: "Location",
    content: "Lagos, VI",
    href: "#",
  },
];

const ContactInfo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
        Get In Touch
      </h3>
      <div className="space-y-6">
        {contactInfo.map((item, index) => (
          <motion.a
            key={item.title}
            href={item.href}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="flex items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
          >
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full mr-4">
              <item.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                {item.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300">{item.content}</p>
            </div>
          </motion.a>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg"
      >
        <div className="flex items-center mb-4">
          <MessageCircle className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3" />
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
            Let's Connect!
          </h4>
        </div>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          I'm always open to discussing new opportunities, interesting projects,
          or just having a chat about technology and development. Feel free to
          reach out!
        </p>
      </motion.div>
    </motion.div>
  );
};

export default ContactInfo;
